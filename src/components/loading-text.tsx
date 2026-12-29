import { HStack, ProgressView, Text } from "@expo/ui/swift-ui";

export default function LoadingText() {
  return (
    <HStack>
      <ProgressView />
      <Text>Loading...</Text>
    </HStack>
  );
}
