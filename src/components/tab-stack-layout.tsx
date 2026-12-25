import { Stack } from "expo-router";

import { headerOptions } from "@/constants/screen";

export default function TabStackLayout({ title }: { title: string }) {
  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen name="index" options={{ title }} />
    </Stack>
  );
}
