import { Host, Text, VStack } from "@expo/ui/swift-ui";
import { font, offset } from "@expo/ui/swift-ui/modifiers";
import { Stack } from "expo-router";

export default function NotFound() {
  return (
    <>
      <Stack.Screen options={{ title: "Not Found", headerShown: true }} />
      <Host style={{ flex: 1 }} alignment="center">
        <VStack alignment="center" spacing={16} modifiers={[offset({ y: -24 })]}>
          <Text modifiers={[font({ textStyle: "largeTitle" })]}>404</Text>
          <Text modifiers={[font({ textStyle: "headline" })]}>What are you even doing here?</Text>
        </VStack>
      </Host>
    </>
  );
}
