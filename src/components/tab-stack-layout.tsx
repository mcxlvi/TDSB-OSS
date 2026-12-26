import { Stack } from "expo-router";

import { headerOptions } from "@/constants/screen-config";

type TabStackLayoutProps = {
  title: string;
};

export default function TabStackLayout({ title }: TabStackLayoutProps) {
  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen name="index" options={{ title }} />
    </Stack>
  );
}
