// ============================================================
// services/backgroundTask.ts
// Background fetch menggunakan expo-task-manager + expo-background-fetch
//
// CATATAN PENTING:
// Background task hanya bekerja penuh pada native build (expo run:android / EAS Build).
// Di Expo Go, background task tidak berjalan saat app tertutup karena keterbatasan
// sandbox Expo Go. Foreground auto-sync (AppState) bekerja normal di Expo Go.
// ============================================================

import * as BackgroundFetch from "expo-background-fetch";
import * as TaskManager from "expo-task-manager";
import { backgroundSync } from "./syncService";

// ── Konstanta ─────────────────────────────────────────────────

export const BACKGROUND_SYNC_TASK = "EDUGUIDE_BACKGROUND_SYNC";

/** Interval background fetch dalam detik (30 menit = 1800 detik) */
const SYNC_INTERVAL_SECONDS = 1800;

// ── Task Definition ───────────────────────────────────────────
// Task HARUS didefinisikan di root level (bukan di dalam fungsi/component)
// TaskManager.defineTask harus dipanggil sebelum app mounted

TaskManager.defineTask(BACKGROUND_SYNC_TASK, async () => {
  console.log("[backgroundTask] Running background sync...");

  try {
    const result = await backgroundSync();

    if (result.success) {
      console.log(
        `[backgroundTask] Sync completed: ${result.message}`
      );
      return BackgroundFetch.BackgroundFetchResult.NewData;
    } else {
      console.warn(`[backgroundTask] Sync failed: ${result.message}`);
      return BackgroundFetch.BackgroundFetchResult.Failed;
    }
  } catch (error) {
    console.warn("[backgroundTask] Unhandled error:", error);
    return BackgroundFetch.BackgroundFetchResult.Failed;
  }
});

// ── Registration ──────────────────────────────────────────────

/**
 * Daftarkan dan aktifkan background sync task.
 * Harus dipanggil saat aplikasi startup.
 */
export async function registerBackgroundSync(): Promise<void> {
  try {
    // Cek apakah BackgroundFetch tersedia di platform ini
    const status = await BackgroundFetch.getStatusAsync();

    if (
      status === BackgroundFetch.BackgroundFetchStatus.Restricted ||
      status === BackgroundFetch.BackgroundFetchStatus.Denied
    ) {
      console.warn(
        "[backgroundTask] Background fetch is restricted or denied by the system"
      );
      return;
    }

    // Cek apakah task sudah terdaftar
    const isRegistered = await TaskManager.isTaskRegisteredAsync(
      BACKGROUND_SYNC_TASK
    );

    if (isRegistered) {
      console.log("[backgroundTask] Task already registered");
      return;
    }

    // Daftarkan background fetch
    await BackgroundFetch.registerTaskAsync(BACKGROUND_SYNC_TASK, {
      minimumInterval: SYNC_INTERVAL_SECONDS,
      stopOnTerminate: false, // Android: lanjutkan meski app ditutup
      startOnBoot: true,     // Android: mulai saat device restart
    });

    console.log(
      `[backgroundTask] Background sync registered (interval: ${SYNC_INTERVAL_SECONDS}s)`
    );
  } catch (error) {
    // Background fetch mungkin tidak tersedia di semua environment
    // Khususnya di Expo Go - ini bukan error fatal
    console.warn(
      "[backgroundTask] registerBackgroundSync error (may be Expo Go limitation):",
      error
    );
  }
}

/**
 * Unregister background sync task.
 * Dipanggil saat user menonaktifkan fitur atau uninstall.
 */
export async function unregisterBackgroundSync(): Promise<void> {
  try {
    const isRegistered = await TaskManager.isTaskRegisteredAsync(
      BACKGROUND_SYNC_TASK
    );

    if (isRegistered) {
      await BackgroundFetch.unregisterTaskAsync(BACKGROUND_SYNC_TASK);
      console.log("[backgroundTask] Background sync unregistered");
    }
  } catch (error) {
    console.warn("[backgroundTask] unregisterBackgroundSync error:", error);
  }
}

/**
 * Cek status registrasi background task saat ini.
 */
export async function getBackgroundSyncStatus(): Promise<{
  isRegistered: boolean;
  fetchStatus: BackgroundFetch.BackgroundFetchStatus | null;
}> {
  try {
    const [isRegistered, fetchStatus] = await Promise.all([
      TaskManager.isTaskRegisteredAsync(BACKGROUND_SYNC_TASK),
      BackgroundFetch.getStatusAsync(),
    ]);

    return { isRegistered, fetchStatus };
  } catch (error) {
    console.warn("[backgroundTask] getBackgroundSyncStatus error:", error);
    return { isRegistered: false, fetchStatus: null };
  }
}

export default {
  registerBackgroundSync,
  unregisterBackgroundSync,
  getBackgroundSyncStatus,
};
