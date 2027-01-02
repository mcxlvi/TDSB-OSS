import { AppTheme } from "@/types/theme";

export const lightTheme: AppTheme = {
  background: "#f2f2f2",
  backgroundSecondary: "#fdfdfd",
  backgroundMuted: "#a0a0a0",
  foreground: "#050505",
  foregroundSecondary: "#2d2d2d",
  foregroundMuted: "#101010",
  card: "#ffffff",
  cardForeground: "#0c0c0c",
  border: "#4e4e4e",
  input: "#f0f0f0",
  ring: "#1f1f1f",
  primary: "#589dea",
  primaryForeground: "#000000",
  secondary: "#1b1b1b",
  secondaryForeground: "#ffffff",
  success: "#0e5625",
  warning: "#6a4d28",
  error: "#883434",
  info: "#2a5d7c",
};

export const darkTheme: AppTheme = {
  background: "#161616",
  backgroundSecondary: "#121212",
  backgroundMuted: "#303030",
  foreground: "#ffffff",
  foregroundSecondary: "#c9c9c9",
  foregroundMuted: "#bebebe",
  card: "#262626",
  cardForeground: "#efefef",
  border: "#4e4e4e",
  input: "#0c0c0c",
  ring: "#b8b8b8",
  primary: "#589dea",
  primaryForeground: "#000000",
  secondary: "#e4e4e4",
  secondaryForeground: "#000000",
  success: "#28d964",
  warning: "#ecc251",
  error: "#db7878",
  info: "#76b6f1",
};

export const appTheme = {
  light: lightTheme,
  dark: darkTheme,
};
