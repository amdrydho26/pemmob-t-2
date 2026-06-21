// ============================================================
// services/notificationService.ts
// Mengelola local push notification menggunakan expo-notifications
// ============================================================

import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

// ── Konfigurasi handler notifikasi global ─────────────────────
// Atur behavior notifikasi saat aplikasi sedang foreground
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

// ── Permission ────────────────────────────────────────────────

/**
 * Minta izin notifikasi dari user.
 * Mengembalikan true jika izin diberikan, false jika ditolak.
 */
export async function requestPermissions(): Promise<boolean> {
  try {
    // Android 13+ memerlukan permission POST_NOTIFICATIONS
    if (Platform.OS === "android") {
      const { status: existingStatus } =
        await Notifications.getPermissionsAsync();

      if (existingStatus === "granted") {
        return true;
      }

      const { status } = await Notifications.requestPermissionsAsync();
      return status === "granted";
    }

    // iOS
    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();

    if (existingStatus === "granted") {
      return true;
    }

    const { status } = await Notifications.requestPermissionsAsync();
    return status === "granted";
  } catch (error) {
    console.warn("[notificationService] requestPermissions error:", error);
    return false;
  }
}

// ── Notification Helpers ──────────────────────────────────────

/**
 * Tampilkan notifikasi lokal ketika sync menemukan mata kuliah baru.
 * @param count Jumlah mata kuliah baru yang ditemukan
 */
export async function scheduleNewCoursesNotification(
  count: number
): Promise<void> {
  try {
    const hasPermission = await requestPermissions();
    if (!hasPermission) {
      console.warn(
        "[notificationService] Notification permission not granted"
      );
      return;
    }

    await Notifications.scheduleNotificationAsync({
      content: {
        title: "📚 Update Mata Kuliah",
        body:
          count === 1
            ? "Ada 1 mata kuliah baru yang tersedia."
            : `Ada ${count} mata kuliah baru yang tersedia.`,
        data: { type: "new_courses", count },
        sound: false,
      },
      trigger: null, // Tampilkan segera
    });

    console.log(
      `[notificationService] Notification scheduled: ${count} new courses`
    );
  } catch (error) {
    console.warn(
      "[notificationService] scheduleNewCoursesNotification error:",
      error
    );
  }
}

/**
 * Tampilkan notifikasi sync berhasil.
 */
export async function scheduleSyncSuccessNotification(): Promise<void> {
  try {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    await Notifications.scheduleNotificationAsync({
      content: {
        title: "✅ Sinkronisasi Berhasil",
        body: "Data mata kuliah sudah diperbarui.",
        data: { type: "sync_success" },
        sound: false,
      },
      trigger: null,
    });
  } catch (error) {
    console.warn(
      "[notificationService] scheduleSyncSuccessNotification error:",
      error
    );
  }
}

/**
 * Bersihkan semua notifikasi yang sudah ditampilkan.
 */
export async function dismissAllNotifications(): Promise<void> {
  try {
    await Notifications.dismissAllNotificationsAsync();
  } catch (error) {
    console.warn(
      "[notificationService] dismissAllNotifications error:",
      error
    );
  }
}

export default {
  requestPermissions,
  scheduleNewCoursesNotification,
  scheduleSyncSuccessNotification,
  dismissAllNotifications,
};
