import AsyncStorage from "@react-native-async-storage/async-storage";
import { Course } from "../types";

const STORAGE_KEY = "@registered_courses";

export async function getRegisteredCourses(): Promise<Course[]> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Course[]) : [];
  } catch (error) {
    console.warn("Gagal memuat daftar mata kuliah", error);
    return [];
  }
}

export async function saveRegisteredCourses(courses: Course[]): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(courses));
  } catch (error) {
    console.warn("Gagal menyimpan daftar mata kuliah", error);
  }
}

export async function registerCourse(course: Course): Promise<{ success: boolean; message: string }> {
  const current = await getRegisteredCourses();
  const exists = current.some((item) => item.id === course.id);

  if (exists) {
    return { success: false, message: "Mata kuliah sudah terdaftar." };
  }

  const updated = [...current, course];
  await saveRegisteredCourses(updated);

  return { success: true, message: "Mata kuliah berhasil ditambahkan." };
}
