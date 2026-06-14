// ============================================================
// Types utama aplikasi EduGuide
// ============================================================

/** Model data Mata Kuliah */
export type Course = {
  id: string;
  nama: string;
  kode: string;
  sks: number;
  dosen: string;
  /** Deskripsi singkat / catatan tambahan (opsional) */
  deskripsi: string;
  catatan?: string;
};

/** Data Profil Mahasiswa */
export type Profile = {
  nim: string;
  nama: string;
  semester: string;
  program?: string;
  fakultas?: string;
  email?: string;
};

/** Pengaturan Aplikasi */
export type Settings = {
  darkMode: boolean;
  notifications: boolean;
};

/** Form data untuk tambah / edit mata kuliah */
export type CourseFormData = {
  nama: string;
  kode: string;
  sks: string; // string karena dari TextInput
  dosen: string;
  catatan: string;
};

// ============================================================
// Navigation Types
// ============================================================

export type RootStackParamList = {
  SplashScreen: undefined;
  MainTabs: undefined;
  CourseDetailScreen: { course: Course };
  EditProfileScreen: undefined;
};

export type BottomTabParamList = {
  HomeScreen: undefined;
  CoursesScreen: undefined;
  ProfileScreen: undefined;
  SettingsScreen: undefined;
};
