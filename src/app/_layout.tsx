import { useReactQueryDevTools } from "@dev-plugins/react-query";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { DefaultTheme, Stack, type Theme, ThemeProvider } from "expo-router";
import { useColorScheme } from "react-native";

import SplashScreenController from "@/components/splash-screen-controller";
import { appTheme } from "@/constants/theme";
import { SessionProvider, useSession } from "@/hooks/useSession";

const queryClient = new QueryClient({ defaultOptions: { queries: { staleTime: 5 * 60 * 1000 } } });

export default function RootLayout() {
  const colourScheme = useColorScheme() === "dark" ? "dark" : "light";

  const theme: Theme = {
    fonts: {
      ...DefaultTheme.fonts,
    },
    colors: {
      background: appTheme[colourScheme].background,
      border: appTheme[colourScheme].border,
      card: appTheme[colourScheme].card,
      notification: appTheme[colourScheme].info,
      primary: appTheme[colourScheme].primary,
      text: appTheme[colourScheme].foreground,
    },
    dark: colourScheme === "dark",
  };

  useReactQueryDevTools(queryClient);

  return (
    <QueryClientProvider client={queryClient}>
      <SessionProvider>
        <SplashScreenController />
        <ThemeProvider value={theme}>
          <RootNavigator />
        </ThemeProvider>
      </SessionProvider>
    </QueryClientProvider>
  );
}

function RootNavigator() {
  const { isLoading, session } = useSession();
  if (isLoading) return null;

  const isLoggedIn = !!session;
  return (
    <Stack screenOptions={{ headerBackButtonDisplayMode: "minimal", headerShown: false }}>
      <Stack.Protected guard={!isLoggedIn}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
      <Stack.Protected guard={isLoggedIn}>
        <Stack.Screen name="(app)" />
      </Stack.Protected>
    </Stack>
  );
}
