// ============================================================
// App.tsx – Entry point aplikasi EduGuide
// Dark mode didukung secara dinamis berdasarkan settings context
//
// v2: Tambahan inisialisasi background task dan notifikasi
// ============================================================

// PENTING: Import backgroundTask harus di ROOT LEVEL agar
// TaskManager.defineTask terpanggil sebelum app mount
import "./src/services/backgroundTask";

import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { PaperProvider } from "react-native-paper";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { AppNavigator } from "./src/navigation/AppNavigator";
import { paperLightTheme, paperDarkTheme } from "./src/theme/colors";
import { AppProvider, useAppContext } from "./src/contexts/AppContext";
import { requestPermissions } from "./src/services/notificationService";
import { registerBackgroundSync } from "./src/services/backgroundTask";

/** Inner wrapper yang bisa akses AppContext untuk dark mode */
function ThemedApp() {
  const { settings } = useAppContext();
  const theme = settings.darkMode ? paperDarkTheme : paperLightTheme;

  // ── Inisialisasi saat startup ──────────────────────────────
  useEffect(() => {
    const initialize = async () => {
      // 1. Minta izin notifikasi
      const hasPermission = await requestPermissions();
      if (!hasPermission) {
        console.warn("[App] Notification permission not granted");
      }

      // 2. Daftarkan background sync task
      await registerBackgroundSync();
    };

    initialize().catch((e) =>
      console.warn("[App] Initialization error:", e)
    );
  }, []);

  return (
    <PaperProvider theme={theme}>
      <NavigationContainer>
        <StatusBar style={settings.darkMode ? "light" : "dark"} />
        <AppNavigator />
      </NavigationContainer>
    </PaperProvider>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <ThemedApp />
      </AppProvider>
    </SafeAreaProvider>
  );
}
