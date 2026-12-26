import { Stack } from "expo-router";

import { headerOptions } from "@/constants/screen-config";

export default function AppLayout() {
  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}
