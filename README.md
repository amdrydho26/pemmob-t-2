# Panduan Akademik Mahasiswa

Aplikasi Expo React Native yang membantu mahasiswa mengakses informasi akademik, melihat daftar mata kuliah, data profil, dan melakukan aksi telepon, email, peta, dan berbagi.

## Cara instalasi

1. Buka terminal di folder proyek.
2. Jalankan:
   ```bash
   npm install
   ```

## Cara menjalankan aplikasi

1. Jalankan server Expo:
   ```bash
   npx expo start
   ```

## Dependensi yang digunakan

- expo
- react
- react-native
- react-native-paper
- @react-navigation/native
- @react-navigation/bottom-tabs
- @react-navigation/native-stack
- @react-native-async-storage/async-storage
- expo-status-bar
- expo-linking
- react-native-safe-area-context
- react-native-screens
- @expo/vector-icons

## Struktur project

- `App.tsx` - entry point aplikasi
- `src/navigation/` - konfigurasi navigator stack dan bottom tabs
- `src/screens/` - layar aplikasi
- `src/components/` - komponen reusable
- `src/data/` - data mata kuliah
- `src/services/` - layanan AsyncStorage
- `src/types/` - tipe TypeScript
- `src/theme/` - tema warna dan tipografi

## Fitur utama

- Splash screen otomatis selama 2 detik
- Bottom tab navigation: Home, Mata Kuliah, Profil
- FlatList untuk daftar mata kuliah
- Detail mata kuliah dengan aksi Daftar, Bagikan, Hubungi Dosen
- Penyimpanan pilihan mata kuliah di AsyncStorage
- Intent telepon, WhatsApp, email, dan Google Maps
- Material Design 3 dengan React Native Paper

## Catatan kualitas

- Sudah diuji dengan `npx tsc --noEmit` tanpa error TypeScript
- Sudah diuji dengan `npx expo lint` tanpa warning penting
- UI mengikuti pedoman Material Design 3 dan desain modern
