// ============================================================
// api/courseApi.ts
// HTTP client menggunakan axios ke JSONPlaceholder (simulasi API)
// Mapping: posts → Course model
// ============================================================

import axios, { AxiosError } from "axios";
import { Course } from "../types";

const BASE_URL = "https://jsonplaceholder.typicode.com";

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// ── Mapping helpers ──────────────────────────────────────────

/** Mapping response dari JSONPlaceholder ke model Course */
function mapPostToCourse(post: {
  id: number;
  title: string;
  body: string;
  userId: number;
}): Course {
  // Ambil 10 post pertama agar tidak terlalu banyak
  const sksOptions = [2, 3, 4];
  const sks = sksOptions[post.id % sksOptions.length];
  return {
    id: `s_${post.id}`, // prefix "s_" menandai data dari server
    nama: post.title
      .split(" ")
      .slice(0, 4)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" "),
    kode: `MK-${String(post.id).padStart(3, "0")}`,
    sks,
    dosen: `Dr. Dosen ${post.userId}`,
    deskripsi: post.body.slice(0, 100),
    catatan: "",
  };
}

// ── Retry logic ──────────────────────────────────────────────

const MAX_RETRIES = 3;
const RETRY_DELAY_MS = 2000;

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function withRetry<T>(fn: () => Promise<T>): Promise<T> {
  let lastError: Error = new Error("Unknown error");

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;
      const isAxiosError = error instanceof AxiosError;
      const isNetworkError =
        isAxiosError && !error.response; // no response = network issue

      // Jangan retry untuk 4xx errors (client error)
      if (isAxiosError && error.response && error.response.status < 500) {
        throw error;
      }

      console.warn(
        `[courseApi] Attempt ${attempt}/${MAX_RETRIES} failed:`,
        isNetworkError ? "Network error" : (error as Error).message
      );

      if (attempt < MAX_RETRIES) {
        await sleep(RETRY_DELAY_MS);
      }
    }
  }

  throw lastError;
}

// ── API Functions ─────────────────────────────────────────────

/**
 * Fetch daftar mata kuliah dari server.
 * Mengambil 10 post pertama dari JSONPlaceholder dan memetakannya ke Course.
 */
export async function fetchCoursesFromServer(): Promise<Course[]> {
  return withRetry(async () => {
    const response = await apiClient.get<
      { id: number; title: string; body: string; userId: number }[]
    >("/posts", {
      params: { _limit: 10 },
    });

    if (!Array.isArray(response.data)) {
      throw new Error("Invalid response format from server");
    }

    return response.data.map(mapPostToCourse);
  });
}

/**
 * POST mata kuliah baru ke server.
 * JSONPlaceholder akan merespons 201 Created namun tidak menyimpan secara persisten.
 */
export async function postCourseToServer(course: Course): Promise<{ success: boolean }> {
  return withRetry(async () => {
    const payload = {
      title: course.nama,
      body: course.catatan || course.deskripsi || "",
      userId: 1,
    };

    const response = await apiClient.post("/posts", payload);

    if (response.status === 201 || response.status === 200) {
      console.log("[courseApi] POST course success:", response.data);
      return { success: true };
    }

    throw new Error(`Unexpected status: ${response.status}`);
  });
}

export default { fetchCoursesFromServer, postCourseToServer };
