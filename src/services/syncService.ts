// ============================================================
// services/syncService.ts
// Logika sinkronisasi data antara server dan AsyncStorage
//
// Flow:
// 1. Cek koneksi internet
// 2. Fetch data dari server
// 3. Ambil data lokal dari AsyncStorage
// 4. Merge (deduplikasi berdasarkan kode mata kuliah)
// 5. Simpan hasil merge ke AsyncStorage
// 6. Tampilkan notifikasi jika ada data baru
// ============================================================

import { Course } from "../types";
import asyncStorage from "../storage/asyncStorage";
import { fetchCoursesFromServer } from "../api/courseApi";
import { isConnected } from "./networkService";
import { scheduleNewCoursesNotification } from "./notificationService";

// ── Types ─────────────────────────────────────────────────────

export type SyncResult = {
  success: boolean;
  newCoursesCount: number;
  totalCourses: number;
  message: string;
  mergedCourses?: Course[];
};

// ── Merge Logic ───────────────────────────────────────────────

/**
 * Merge data server dan lokal, hindari duplikasi berdasarkan kode mata kuliah.
 * Data lokal memiliki prioritas lebih tinggi (tidak akan ditimpa server).
 *
 * @param localCourses Data dari AsyncStorage
 * @param serverCourses Data dari server
 * @returns Data hasil merge dan jumlah data baru
 */
function mergeCourses(
  localCourses: Course[],
  serverCourses: Course[]
): { merged: Course[]; newCount: number } {
  // Set kode mata kuliah lokal untuk lookup cepat
  const localKodes = new Set(
    localCourses.map((c) => c.kode.toUpperCase())
  );
  const localIds = new Set(localCourses.map((c) => c.id));

  // Filter server courses yang belum ada di lokal
  const genuinelyNew = serverCourses.filter(
    (serverCourse) =>
      !localKodes.has(serverCourse.kode.toUpperCase()) &&
      !localIds.has(serverCourse.id)
  );

  const merged = [...localCourses, ...genuinelyNew];

  return {
    merged,
    newCount: genuinelyNew.length,
  };
}

// ── Sync Function ─────────────────────────────────────────────

/**
 * Sinkronisasi mata kuliah dari server dengan data lokal.
 *
 * @param onCoursesUpdated Callback dipanggil saat data berhasil dimerge,
 *                         digunakan untuk update React Context dari luar service.
 */
export async function syncCourses(
  onCoursesUpdated?: (courses: Course[]) => void
): Promise<SyncResult> {
  // 1. Cek koneksi
  const connected = await isConnected();

  if (!connected) {
    return {
      success: false,
      newCoursesCount: 0,
      totalCourses: 0,
      message: "Tidak ada koneksi internet. Menampilkan data lokal.",
    };
  }

  try {
    // 2. Fetch dari server (dengan retry logic di courseApi)
    console.log("[syncService] Fetching courses from server...");
    const serverCourses = await fetchCoursesFromServer();

    // 3. Ambil data lokal
    const localCourses = await asyncStorage.getCoursesFromAsync();

    // 4. Merge data
    const { merged, newCount } = mergeCourses(localCourses, serverCourses);

    // 5. Simpan ke AsyncStorage hanya jika ada data baru
    if (newCount > 0) {
      await asyncStorage.saveCoursesToAsync(merged);
      console.log(`[syncService] Saved ${merged.length} courses (${newCount} new)`);

      // 6. Notifikasi jika ada mata kuliah baru
      await scheduleNewCoursesNotification(newCount);
    }

    // 7. Update context (jika callback diberikan)
    if (onCoursesUpdated) {
      onCoursesUpdated(merged);
    }

    return {
      success: true,
      newCoursesCount: newCount,
      totalCourses: merged.length,
      message:
        newCount > 0
          ? `Sinkronisasi berhasil! ${newCount} mata kuliah baru ditemukan.`
          : "Data sudah up to date.",
      mergedCourses: merged,
    };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Terjadi kesalahan saat sinkronisasi";

    console.warn("[syncService] syncCourses error:", error);

    return {
      success: false,
      newCoursesCount: 0,
      totalCourses: 0,
      message: `Gagal sinkronisasi: ${message}`,
    };
  }
}

/**
 * Fetch data terbaru dari server dan update AsyncStorage.
 * Digunakan untuk background task (tidak perlu update context).
 */
export async function backgroundSync(): Promise<SyncResult> {
  return syncCourses(undefined);
}

export default {
  syncCourses,
  backgroundSync,
};
