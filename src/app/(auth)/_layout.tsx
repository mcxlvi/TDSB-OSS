import { Stack } from "expo-router";

import { headerOptions } from "@/constants/screen-config";

export default function AuthLayout() {
  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen name="sign-in" options={{ title: "Sign In" }} />
    </Stack>
  );
}
