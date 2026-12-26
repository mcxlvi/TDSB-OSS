import { SplashScreen } from "expo-router";

import { useSession } from "@/hooks/useSession";

SplashScreen.preventAutoHideAsync();

export default function SplashScreenController() {
  const { isLoading } = useSession();

  if (!isLoading) {
    SplashScreen.hideAsync();
  }

  return null;
}
