import { MD3LightTheme } from "react-native-paper";

export const themeColors = {
  background: "#f5f5f7",
  surface: "#ffffff",
  primary: "#0071e3",
  onSurface: "#1d1d1f",
  secondary: "#707070",
  text: "#1d1d1f",
  surfaceVariant: "#e8e8ed",
  outline: "#d2d2d7",
  error: "#b64400",
};

export const paperTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: themeColors.primary,
    background: themeColors.background,
    surface: themeColors.surface,
    text: themeColors.text,
    onSurface: themeColors.onSurface,
    secondary: themeColors.secondary,
    outline: themeColors.outline,
  },
};

