// ============================================================
// mmkvStorage.ts – Cache cepat menggunakan MMKV v3
// API: createMMKV() bukan new MMKV()
// Method: .remove() bukan .delete()
// Flow: Baca MMKV dulu → jika kosong ambil AsyncStorage → sync ke MMKV
// ============================================================

import { createMMKV } from "react-native-mmkv";
import { Course, Profile, Settings } from "../types";

/** Instance MMKV tunggal untuk seluruh app */
const storage = createMMKV({ id: "eg_storage" });

const COURSES_KEY = "eg_courses";
const PROFILE_KEY = "eg_profile";
const SETTINGS_KEY = "eg_settings";

// ── Courses ──────────────────────────────────────────────────

export function getCoursesFromMMKV(): Course[] | null {
  try {
    const raw = storage.getString(COURSES_KEY);
    return raw ? (JSON.parse(raw) as Course[]) : null;
  } catch (e) {
    console.warn("mmkv getCourses error", e);
    return null;
  }
}

export function saveCoursesToMMKV(courses: Course[]): void {
  try {
    storage.set(COURSES_KEY, JSON.stringify(courses));
  } catch (e) {
    console.warn("mmkv saveCourses error", e);
  }
}

// ── Profile ───────────────────────────────────────────────────

export function getProfileFromMMKV(): Profile | null {
  try {
    const raw = storage.getString(PROFILE_KEY);
    return raw ? (JSON.parse(raw) as Profile) : null;
  } catch (e) {
    console.warn("mmkv getProfile error", e);
    return null;
  }
}

export function saveProfileToMMKV(profile: Profile): void {
  try {
    storage.set(PROFILE_KEY, JSON.stringify(profile));
  } catch (e) {
    console.warn("mmkv saveProfile error", e);
  }
}

// ── Settings ──────────────────────────────────────────────────

export function getSettingsFromMMKV(): Settings | null {
  try {
    const raw = storage.getString(SETTINGS_KEY);
    return raw ? (JSON.parse(raw) as Settings) : null;
  } catch (e) {
    console.warn("mmkv getSettings error", e);
    return null;
  }
}

export function saveSettingsToMMKV(settings: Settings): void {
  try {
    storage.set(SETTINGS_KEY, JSON.stringify(settings));
  } catch (e) {
    console.warn("mmkv saveSettings error", e);
  }
}

// ── Reset / Clear ─────────────────────────────────────────────

/** Hapus semua cache MMKV (method v3: .remove() bukan .delete()) */
export function clearAllFromMMKV(): void {
  try {
    storage.remove(COURSES_KEY);
    storage.remove(PROFILE_KEY);
    storage.remove(SETTINGS_KEY);
  } catch (e) {
    console.warn("mmkv clearAll error", e);
  }
}

export default {
  getCoursesFromMMKV,
  saveCoursesToMMKV,
  getProfileFromMMKV,
  saveProfileToMMKV,
  getSettingsFromMMKV,
  saveSettingsToMMKV,
  clearAllFromMMKV,
};
