// ============================================================
// asyncStorage.ts – Persistent storage menggunakan AsyncStorage
// Flow: Data selalu disimpan ke AsyncStorage sebagai source of truth
// MMKV digunakan sebagai cache cepat di atas AsyncStorage
// ============================================================

import AsyncStorage from "@react-native-async-storage/async-storage";
import { Course, Profile, Settings } from "../types";

const COURSES_KEY = "@eg_courses";
const PROFILE_KEY = "@eg_profile";
const SETTINGS_KEY = "@eg_settings";

// ── Courses ──────────────────────────────────────────────────

export async function getCoursesFromAsync(): Promise<Course[]> {
  try {
    const raw = await AsyncStorage.getItem(COURSES_KEY);
    return raw ? (JSON.parse(raw) as Course[]) : [];
  } catch (e) {
    console.warn("asyncStorage getCourses error", e);
    return [];
  }
}

export async function saveCoursesToAsync(courses: Course[]): Promise<void> {
  try {
    await AsyncStorage.setItem(COURSES_KEY, JSON.stringify(courses));
  } catch (e) {
    console.warn("asyncStorage saveCourses error", e);
    throw e;
  }
}

// ── Profile ───────────────────────────────────────────────────

export async function getProfileFromAsync(): Promise<Profile | null> {
  try {
    const raw = await AsyncStorage.getItem(PROFILE_KEY);
    return raw ? (JSON.parse(raw) as Profile) : null;
  } catch (e) {
    console.warn("asyncStorage getProfile error", e);
    return null;
  }
}

export async function saveProfileToAsync(profile: Profile): Promise<void> {
  try {
    await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch (e) {
    console.warn("asyncStorage saveProfile error", e);
    throw e;
  }
}

// ── Settings ──────────────────────────────────────────────────

export async function getSettingsFromAsync(): Promise<Settings | null> {
  try {
    const raw = await AsyncStorage.getItem(SETTINGS_KEY);
    return raw ? (JSON.parse(raw) as Settings) : null;
  } catch (e) {
    console.warn("asyncStorage getSettings error", e);
    return null;
  }
}

export async function saveSettingsToAsync(settings: Settings): Promise<void> {
  try {
    await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (e) {
    console.warn("asyncStorage saveSettings error", e);
    throw e;
  }
}

// ── Reset / Clear ─────────────────────────────────────────────

/** Hapus semua data dari AsyncStorage */
export async function clearAllFromAsync(): Promise<void> {
  try {
    await AsyncStorage.multiRemove([COURSES_KEY, PROFILE_KEY, SETTINGS_KEY]);
  } catch (e) {
    console.warn("asyncStorage clearAll error", e);
    throw e;
  }
}

export default {
  getCoursesFromAsync,
  saveCoursesToAsync,
  getProfileFromAsync,
  saveProfileToAsync,
  getSettingsFromAsync,
  saveSettingsToAsync,
  clearAllFromAsync,
};
