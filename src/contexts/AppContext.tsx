// ============================================================
// AppContext.tsx
// Global State Management menggunakan React Context
// Persistence: AsyncStorage Only
// ============================================================

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import asyncStorage from "../storage/asyncStorage";
import { Course, Profile, Settings } from "../types";

const defaultSettings: Settings = {
  darkMode: false,
  notifications: true,
};

type AppContextShape = {
  courses: Course[];
  profile: Profile | null;
  settings: Settings;
  loading: boolean;

  setCourses: (courses: Course[]) => void;
  addCourse: (course: Course) => void;
  updateCourse: (course: Course) => void;
  deleteCourse: (id: string) => void;

  setProfile: (profile: Profile | null) => void;
  setSettings: (settings: Settings) => void;

  reload: () => Promise<void>;
  resetAll: () => Promise<void>;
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
    } catch (error) {
      console.warn(
        "AppContext load error:",
        error
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // ==========================================================
  // Persist Courses
  // ==========================================================

  const persistCourses = async (
    courses: Course[]
  ) => {
    try {
      await asyncStorage.saveCoursesToAsync(
        courses
      );
    } catch (error) {
      console.warn(
        "persist courses error",
        error
      );
    }
  };

  // ==========================================================
  // Courses CRUD
  // ==========================================================

  const setCourses = (
    courses: Course[]
  ) => {
    setCoursesState(courses);
    persistCourses(courses);
  };

  const addCourse = (
    course: Course
  ) => {
    const updated = [
      ...courses,
      course,
    ];

    setCoursesState(updated);
    persistCourses(updated);
  };

  const updateCourse = (
    course: Course
  ) => {
    const updated = courses.map(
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
    const updated = courses.filter(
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
        .catch((error) =>
          console.warn(
            "persist profile error",
            error
          )
        );
    }
  };

  // ==========================================================
  // Settings
  // ==========================================================

  const setSettings = (
    settings: Settings
  ) => {
    setSettingsState(settings);

    asyncStorage
      .saveSettingsToAsync(settings)
      .catch((error) =>
        console.warn(
          "persist settings error",
          error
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
    } catch (error) {
      console.warn(
        "resetAll error",
        error
      );
    }
  };

  return (
    <AppContext.Provider
      value={{
        courses,
        profile,
        settings,
        loading,

        setCourses,
        addCourse,
        updateCourse,
        deleteCourse,

        setProfile,
        setSettings,

        reload: load,
        resetAll,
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