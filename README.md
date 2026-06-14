# EduGuide – Panduan Akademik Mahasiswa

Aplikasi mobile React Native + Expo untuk panduan akademik mahasiswa dengan fitur CRUD mata kuliah, manajemen profil, dark mode, dan storage berlapis (MMKV + AsyncStorage).

---

## 📱 Fitur Utama

| Fitur | Status |
|---|---|
| Splash Screen | ✅ |
| Bottom Navigation (4 Tab) | ✅ |
| CRUD Mata Kuliah (Modal) | ✅ |
| Search & Filter realtime | ✅ |
| Detail Mata Kuliah | ✅ |
| Edit Profil Mahasiswa | ✅ |
| Dark Mode | ✅ |
| AsyncStorage | ✅ |
| MMKV Cache | ✅ |
| React Context | ✅ |
| Share API | ✅ |
| WhatsApp / Email / Maps | ✅ |

---

## 🏗️ Arsitektur Aplikasi

```
App.tsx
└── AppProvider (Context)
    └── ThemedApp
        └── NavigationContainer
            └── AppNavigator (Stack)
                ├── SplashScreen
                ├── MainTabs (Bottom Tabs)
                │   ├── HomeScreen
                │   ├── CoursesScreen
                │   ├── ProfileScreen
                │   └── SettingsScreen
                ├── CourseDetailScreen
                └── EditProfileScreen
```

### Alur Data

```
User Action
  → AppContext (setCourses / setProfile / setSettings)
      → MMKV (sinkron, cache cepat)
      → AsyncStorage (async, persistent)
```

---

## 📂 Struktur Folder

```
src/
├── components/
│   ├── AcademicCard.tsx     # Kartu statistik akademik
│   ├── CourseCard.tsx       # Kartu mata kuliah (Edit/Delete)
│   ├── EmptyState.tsx       # Tampilan daftar kosong
│   ├── FilterChipGroup.tsx  # Filter chip SKS
│   ├── LoadingOverlay.tsx   # Full-screen loading
│   ├── MenuCard.tsx         # Quick menu card
│   ├── ProfileHeader.tsx    # Header profil mahasiswa
│   ├── SearchBar.tsx        # Search bar
│   └── SettingItem.tsx      # Row pengaturan + switch
│
├── contexts/
│   └── AppContext.tsx       # Global state + CRUD helpers
│
├── data/
│   └── courses.ts           # Data statis (referensi awal)
│
├── navigation/
│   ├── AppNavigator.tsx     # Root Stack Navigator
│   └── BottomTabs.tsx       # Bottom Tab Navigator
│
├── screens/
│   ├── SplashScreen.tsx
│   ├── HomeScreen.tsx
│   ├── CoursesScreen.tsx
│   ├── CourseFormModal.tsx  # Modal Add/Edit
│   ├── CourseDetailScreen.tsx
│   ├── ProfileScreen.tsx
│   ├── EditProfileScreen.tsx
│   └── SettingsScreen.tsx
│
├── services/
│   └── storage.ts           # Legacy storage service
│
├── storage/
│   ├── asyncStorage.ts      # AsyncStorage utilities
│   └── mmkvStorage.ts       # MMKV utilities
│
├── theme/
│   └── colors.ts            # Light/Dark tema Material Design 3
│
└── types/
    └── index.ts             # TypeScript types
```

---

## 🗄️ AsyncStorage

AsyncStorage adalah **source of truth** (penyimpanan utama) yang persisten.

### Keys yang digunakan

| Key | Data |
|---|---|
| `@eg_courses` | `Course[]` |
| `@eg_profile` | `Profile` |
| `@eg_settings` | `Settings` |

### Cara Kerja

```typescript
// Baca data
const courses = await AsyncStorage.getItem('@eg_courses');
const parsed = courses ? JSON.parse(courses) : [];

// Simpan data
await AsyncStorage.setItem('@eg_courses', JSON.stringify(courses));

// Hapus semua
await AsyncStorage.multiRemove(['@eg_courses', '@eg_profile', '@eg_settings']);
```

Data **tetap ada** setelah aplikasi ditutup atau restart.

---

## ⚡ MMKV Cache

MMKV adalah **cache cepat** yang berjalan di lapisan C++ (sinkron, tidak perlu `await`).

### Keunggulan MMKV vs AsyncStorage

| Aspek | MMKV | AsyncStorage |
|---|---|---|
| Kecepatan | ~30x lebih cepat | Standard |
| API | Sinkron | Async |
| Persistence | ✅ | ✅ |
| Thread Safety | ✅ | ✅ |
| Enkripsi | Opsional | ❌ |

### Flow Pengambilan Data

```
App Launch
  ↓
Baca MMKV (sinkron, sangat cepat)
  ↓ jika kosong
Baca AsyncStorage (async)
  ↓
Simpan ke MMKV (untuk request berikutnya)
  ↓
Tampilkan ke UI
```


### Implementasi

```typescript
// mmkvStorage.ts
const storage = new MMKV({ id: 'eg_storage' });

// Baca (sinkron)
const raw = storage.getString('eg_courses');

// Tulis (sinkron)
storage.set('eg_courses', JSON.stringify(courses));

// Hapus
storage.delete('eg_courses');
```

---

## 🌐 Context API

`AppContext` mengelola seluruh state global aplikasi.

### State yang dikelola

```typescript
type AppContextShape = {
  courses: Course[];       // Daftar mata kuliah
  profile: Profile | null; // Profil mahasiswa
  settings: Settings;      // Pengaturan (darkMode, notifications)
  loading: boolean;        // Status loading

  // CRUD Mata Kuliah
  addCourse: (c: Course) => void;
  updateCourse: (c: Course) => void;
  deleteCourse: (id: string) => void;
  setCourses: (c: Course[]) => void;

  // Profile & Settings
  setProfile: (p: Profile | null) => void;
  setSettings: (s: Settings) => void;

  // Utilities
  reload: () => Promise<void>;
  resetAll: () => Promise<void>;
};
```

### Custom Hook

```typescript
import { useAppContext } from '../contexts/AppContext';

function MyScreen() {
  const { courses, addCourse, profile } = useAppContext();
  // ...
}
```

---

## 🔍 Search & Filter

Search dan filter berjalan **realtime** menggunakan `useMemo` di `CoursesScreen`.

### Implementasi

```typescript
const filtered = useMemo(() => {
  let result = [...courses];

  // Filter SKS
  if (filter !== 'Semua') {
    const sksNum = parseInt(filter, 10);
    result = result.filter((c) => c.sks === sksNum);
  }

  // Search: nama, kode, dosen
  const q = query.toLowerCase().trim();
  if (q) {
    result = result.filter(
      (c) =>
        c.nama.toLowerCase().includes(q) ||
        c.kode.toLowerCase().includes(q) ||
        c.dosen.toLowerCase().includes(q)
    );
  }

  return result;
}, [courses, query, filter]);
```

---

## 📝 CRUD Mata Kuliah

### Tambah Mata Kuliah

1. Tap FAB **"+ Tambah"** di `CoursesScreen`
2. Isi form di `CourseFormModal`:
   - Nama Mata Kuliah (min 3 karakter)
   - Kode (wajib, auto uppercase)
   - SKS (2–6)
   - Dosen (wajib)
   - Catatan (opsional)
3. Tap **"Tambah"** → data tersimpan ke MMKV + AsyncStorage

### Edit Mata Kuliah

1. Tap ikon ✏️ pada `CourseCard`
2. Form ter-pre-fill dengan data existing
3. Tap **"Simpan"** → data diupdate

### Hapus Mata Kuliah

1. Tap ikon 🗑️ pada `CourseCard`
2. Konfirmasi Alert
3. Data dihapus dari state + MMKV + AsyncStorage

### Lihat Detail

1. Tap kartu atau tombol "Lihat Detail"
2. Navigasi ke `CourseDetailScreen` dengan params `{ course }`

---

## 🚀 Cara Menjalankan

```bash
# Install dependencies
npm install

# Jalankan di Expo Go / Development Build
npx expo start

# Android
npx expo start --android

# iOS
npx expo start --ios
```

> ⚠️ **MMKV** membutuhkan **Expo Development Build** (bukan Expo Go standar).
> Jalankan `npx expo run:android` atau `npx expo run:ios` untuk build native.

---

## 📦 Dependencies Utama

| Package | Versi | Fungsi |
|---|---|---|
| `expo` | ~54.x | Framework |
| `react-native` | 0.81.x | Core |
| `@react-navigation/native` | ^7.x | Navigasi |
| `@react-navigation/bottom-tabs` | ^7.x | Tab navigator |
| `@react-navigation/native-stack` | ^7.x | Stack navigator |
| `react-native-paper` | ^5.x | Material Design 3 |
| `@react-native-async-storage/async-storage` | ^1.x | Persistent storage |
| `react-native-mmkv` | ^3.x | Fast cache storage |
| `react-native-safe-area-context` | ~5.x | Safe area |
| `@expo/vector-icons` | ^15.x | Icons |

---

## ✅ Checklist Fitur

- [x] Splash Screen berjalan
- [x] Bottom Navigation (4 tab) berjalan
- [x] CRUD Mata Kuliah berjalan (Modal)
- [x] AsyncStorage berjalan
- [x] MMKV berjalan
- [x] Search realtime berjalan
- [x] Filter SKS berjalan
- [x] Edit Mata Kuliah berjalan
- [x] Delete Mata Kuliah berjalan
- [x] Share Mata Kuliah berjalan
- [x] WhatsApp berjalan
- [x] Email berjalan
- [x] Google Maps berjalan
- [x] Dark Mode berjalan (dynamic)
- [x] Setting tersimpan (auto-save)
- [x] Profil tersimpan (AsyncStorage + MMKV)
- [x] Edit Profil tersimpan
- [x] Empty State tampil
- [x] Loading State tampil
- [x] TypeScript types lengkap
