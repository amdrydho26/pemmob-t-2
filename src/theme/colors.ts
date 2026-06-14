// ============================================================
// theme/colors.ts – Tema Material Design 3 untuk EduGuide
// Mendukung Light Mode dan Dark Mode
// ============================================================

import { MD3DarkTheme, MD3LightTheme } from "react-native-paper";

// ── Light Mode Colors ─────────────────────────────────────────
export const lightColors = {
  background: "#f5f5f7",
  surface: "#ffffff",
  primary: "#0071e3",
  onPrimary: "#ffffff",
  onSurface: "#1d1d1f",
  secondary: "#6e6e73",
  text: "#1d1d1f",
  surfaceVariant: "#e8e8ed",
  outline: "#d2d2d7",
  error: "#b64400",
  onBackground: "#1d1d1f",
};

// ── Dark Mode Colors ──────────────────────────────────────────
export const darkColors = {
  background: "#0d0d0f",
  surface: "#1c1c1e",
  primary: "#4da3ff",
  onPrimary: "#001833",
  onSurface: "#f2f2f7",
  secondary: "#98989f",
  text: "#f2f2f7",
  surfaceVariant: "#2c2c2e",
  outline: "#3a3a3c",
  error: "#ff6b6b",
  onBackground: "#f2f2f7",
};

// ── Paper Themes ──────────────────────────────────────────────
export const paperLightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: lightColors.primary,
    onPrimary: lightColors.onPrimary,
    background: lightColors.background,
    surface: lightColors.surface,
    onSurface: lightColors.onSurface,
    secondary: lightColors.secondary,
    outline: lightColors.outline,
    surfaceVariant: lightColors.surfaceVariant,
    error: lightColors.error,
  },
};

export const paperDarkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: darkColors.primary,
    onPrimary: darkColors.onPrimary,
    background: darkColors.background,
    surface: darkColors.surface,
    onSurface: darkColors.onSurface,
    secondary: darkColors.secondary,
    outline: darkColors.outline,
    surfaceVariant: darkColors.surfaceVariant,
    error: darkColors.error,
  },
};

/** Backward compat – default ke light theme */
export const themeColors = lightColors;
export const paperTheme = paperLightTheme;
