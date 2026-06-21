// ============================================================
// AppContext.tsx
// Global State Management menggunakan React Context
// Persistence: AsyncStorage Only
//
// v2: Tambahan fitur Networking
//   - isOnline: status koneksi internet
//   - isSyncing: loading state saat sync
//   - error: pesan error terakhir
//   - syncCourses(): sinkronisasi dari server
//   - fetchCourses(): fetch data dari context / storage
//   - postCourse(): POST ke server lalu simpan lokal
// ============================================================

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { AppState, AppStateStatus } from "react-native";

import asyncStorage from "../storage/asyncStorage";
import { Course, Profile, Settings } from "../types";
import { subscribeToNetworkChanges, isConnected } from "../services/networkService";
import { syncCourses as doSyncCourses } from "../services/syncService";
import { postCourseToServer } from "../api/courseApi";

const defaultSettings: Settings = {
  darkMode: false,
  notifications: true,
};

// ── Context Shape ─────────────────────────────────────────────

type AppContextShape = {
  courses: Course[];
  profile: Profile | null;
  settings: Settings;
  loading: boolean;

  // === State baru v2 ===
  isOnline: boolean;
  isSyncing: boolean;
  error: string | null;

  // === CRUD lama (tidak berubah) ===
  setCourses: (courses: Course[]) => void;
  addCourse: (course: Course) => void;
  updateCourse: (course: Course) => void;
  deleteCourse: (id: string) => void;

  setProfile: (profile: Profile | null) => void;
  setSettings: (settings: Settings) => void;

  reload: () => Promise<void>;
  resetAll: () => Promise<void>;

  // === Fungsi baru v2 ===
  /** Sinkronisasi mata kuliah dari server, merge dengan data lokal */
  syncCourses: () => Promise<{ success: boolean; message: string }>;
  /** Fetch ulang data dari AsyncStorage ke state */
  fetchCourses: () => Promise<void>;
  /** POST mata kuliah ke server + simpan lokal */
  postCourse: (course: Course) => Promise<{ success: boolean; message: string }>;
  /** Clear error state */
  clearError: () => void;
};

const AppContext = createContext<AppContextShape | undefined>(
  undefined
);

export const AppProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [courses, setCoursesState] = useState<Course[]>([]);
  const [profile, setProfileState] =
    useState<Profile | null>(null);

  const [settings, setSettingsState] =
    useState<Settings>(defaultSettings);

  const [loading, setLoading] = useState(true);

  // === State baru v2 ===
  const [isOnline, setIsOnline] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Ref untuk courses agar tersedia di closure async tanpa stale state
  const coursesRef = useRef<Course[]>([]);
  coursesRef.current = courses;

  // ==========================================================
  // Load Data
  // ==========================================================

  const load = useCallback(async () => {
    setLoading(true);

    try {
      const loadedCourses =
        await asyncStorage.getCoursesFromAsync();

      const loadedProfile =
        await asyncStorage.getProfileFromAsync();

      const loadedSettings =
        await asyncStorage.getSettingsFromAsync();

      setCoursesState(loadedCourses ?? []);
      setProfileState(loadedProfile ?? null);

      setSettingsState(
        loadedSettings ?? defaultSettings
      );
    } catch (err) {
      console.warn(
        "AppContext load error:",
        err
      );
      setError("Gagal memuat data lokal.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // ==========================================================
  // Network Status – Subscribe NetInfo
  // ==========================================================

  useEffect(() => {
    // Set status awal
    isConnected().then(setIsOnline).catch(() => setIsOnline(false));

    // Subscribe perubahan koneksi
    const unsubscribe = subscribeToNetworkChanges((online) => {
      setIsOnline(online);
    });

    return () => unsubscribe();
  }, []);

  // ==========================================================
  // AppState – Auto sync saat kembali ke foreground
  // ==========================================================

  const appStateRef = useRef<AppStateStatus>(AppState.currentState);

  useEffect(() => {
    const subscription = AppState.addEventListener(
      "change",
      async (nextAppState: AppStateStatus) => {
        const wasBackground =
          appStateRef.current === "background" ||
          appStateRef.current === "inactive";
        const nowActive = nextAppState === "active";

        if (wasBackground && nowActive) {
          console.log("[AppContext] App returned to foreground – auto sync");
          // Jalankan sync di background tanpa block UI
          doSyncCourses((merged) => {
            setCoursesState(merged);
          }).catch((e) =>
            console.warn("[AppContext] foreground sync error:", e)
          );
        }

        appStateRef.current = nextAppState;
      }
    );

    return () => subscription.remove();
  }, []);

  // ==========================================================
  // Persist Courses
  // ==========================================================

  const persistCourses = async (
    updated: Course[]
  ) => {
    try {
      await asyncStorage.saveCoursesToAsync(
        updated
      );
    } catch (err) {
      console.warn(
        "persist courses error",
        err
      );
    }
  };

  // ==========================================================
  // Courses CRUD (tidak berubah dari versi lama)
  // ==========================================================

  const setCourses = (
    updated: Course[]
  ) => {
    setCoursesState(updated);
    persistCourses(updated);
  };

  const addCourse = (
    course: Course
  ) => {
    const updated = [
      ...coursesRef.current,
      course,
    ];

    setCoursesState(updated);
    persistCourses(updated);
  };

  const updateCourse = (
    course: Course
  ) => {
    const updated = coursesRef.current.map(
      (item) =>
        item.id === course.id
          ? course
          : item
    );

    setCoursesState(updated);
    persistCourses(updated);
  };

  const deleteCourse = (
    id: string
  ) => {
    const updated = coursesRef.current.filter(
      (item) => item.id !== id
    );

    setCoursesState(updated);
    persistCourses(updated);
  };

  // ==========================================================
  // Profile
  // ==========================================================

  const setProfile = (
    profile: Profile | null
  ) => {
    setProfileState(profile);

    if (profile) {
      asyncStorage
        .saveProfileToAsync(profile)
        .catch((err) =>
          console.warn(
            "persist profile error",
            err
          )
        );
    }
  };

  // ==========================================================
  // Settings
  // ==========================================================

  const setSettings = (
    updated: Settings
  ) => {
    setSettingsState(updated);

    asyncStorage
      .saveSettingsToAsync(updated)
      .catch((err) =>
        console.warn(
          "persist settings error",
          err
        )
      );
  };

  // ==========================================================
  // Reset All
  // ==========================================================

  const resetAll = async () => {
    try {
      await asyncStorage.clearAllFromAsync();

      setCoursesState([]);
      setProfileState(null);

      setSettingsState(
        defaultSettings
      );
      setError(null);
    } catch (err) {
      console.warn(
        "resetAll error",
        err
      );
    }
  };

  // ==========================================================
  // Fungsi Baru v2 – Networking
  // ==========================================================

  /**
   * Sinkronisasi dari server. Update state setelah selesai.
   */
  const syncCourses = async (): Promise<{ success: boolean; message: string }> => {
    if (isSyncing) {
      return { success: false, message: "Sinkronisasi sedang berjalan..." };
    }

    setIsSyncing(true);
    setError(null);

    try {
      const result = await doSyncCourses((merged) => {
        setCoursesState(merged);
      });

      if (!result.success) {
        setError(result.message);
      }

      return { success: result.success, message: result.message };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Gagal sinkronisasi";
      setError(message);
      return { success: false, message };
    } finally {
      setIsSyncing(false);
    }
  };

  /**
   * Fetch ulang data dari AsyncStorage ke state React.
   */
  const fetchCourses = async (): Promise<void> => {
    try {
      const loaded = await asyncStorage.getCoursesFromAsync();
      setCoursesState(loaded ?? []);
    } catch (err) {
      console.warn("[AppContext] fetchCourses error:", err);
      setError("Gagal memuat data mata kuliah.");
    }
  };

  /**
   * POST mata kuliah ke server. Jika online: POST dulu, lalu simpan lokal.
   * Jika offline atau POST gagal: tetap simpan lokal (offline-first).
   */
  const postCourse = async (
    course: Course
  ): Promise<{ success: boolean; message: string }> => {
    // Simpan lokal terlebih dahulu (offline-first)
    addCourse(course);

    if (!isOnline) {
      return {
        success: true,
        message: "Disimpan secara lokal (offline).",
      };
    }

    // Coba POST ke server
    try {
      await postCourseToServer(course);
      return {
        success: true,
        message: "Mata kuliah berhasil disimpan dan dikirim ke server.",
      };
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Gagal POST ke server";
      console.warn("[AppContext] postCourse server error:", message);
      // Data sudah tersimpan lokal, jadi ini bukan error fatal
      return {
        success: true,
        message: `Disimpan lokal. Server tidak dapat dijangkau: ${message}`,
      };
    }
  };

  const clearError = () => setError(null);

  return (
    <AppContext.Provider
      value={{
        courses,
        profile,
        settings,
        loading,

        isOnline,
        isSyncing,
        error,

        setCourses,
        addCourse,
        updateCourse,
        deleteCourse,

        setProfile,
        setSettings,

        reload: load,
        resetAll,

        syncCourses,
        fetchCourses,
        postCourse,
        clearError,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useAppContext(): AppContextShape {
  const context =
    useContext(AppContext);

  if (!context) {
    throw new Error(
      "useAppContext must be used within AppProvider"
    );
  }

  return context;
}

export default AppContext;