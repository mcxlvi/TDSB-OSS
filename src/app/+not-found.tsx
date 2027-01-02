import ThemedHost from "@/components/themed-host";
import { Button, Text, VStack } from "@expo/ui/swift-ui";
import { font, offset } from "@expo/ui/swift-ui/modifiers";
import { Stack, useRouter } from "expo-router";

export default function NotFound() {
  const router = useRouter();

  return (
    <>
      <Stack.Screen options={{ title: "Not Found", headerShown: true }} />
      <ThemedHost alignment="center">
        <VStack alignment="center" spacing={16} modifiers={[offset({ y: -24 })]}>
          <Text modifiers={[font({ textStyle: "largeTitle" })]}>404</Text>
          <Text modifiers={[font({ textStyle: "headline" })]}>What are you even doing here?</Text>
          <Button label="Return Home" onPress={() => router.replace("/")} />
        </VStack>
      </ThemedHost>
    </>
  );
}
