// ============================================================
// App.tsx – Entry point aplikasi EduGuide
// Dark mode didukung secara dinamis berdasarkan settings context
// ============================================================

import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { PaperProvider } from "react-native-paper";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { AppNavigator } from "./src/navigation/AppNavigator";
import { paperLightTheme, paperDarkTheme } from "./src/theme/colors";
import { AppProvider, useAppContext } from "./src/contexts/AppContext";

/** Inner wrapper yang bisa akses AppContext untuk dark mode */
function ThemedApp() {
  const { settings } = useAppContext();
  const theme = settings.darkMode ? paperDarkTheme : paperLightTheme;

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
