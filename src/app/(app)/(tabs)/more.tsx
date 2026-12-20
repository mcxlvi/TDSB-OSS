import { useSession } from "@/auth/session-context";
import { Button, Host, List, NavigationStack, Text } from "@expo/ui/swift-ui";
import { navigationTitle } from "@expo/ui/swift-ui/modifiers";
import { router } from "expo-router";

export default function More() {
  const { signOut } = useSession();

  return (
    <Host style={{ flex: 1 }}>
      <NavigationStack>
        <List modifiers={[navigationTitle("More")]}>
          <Button label="Sign Out" onPress={signOut} />
        </List>
      </NavigationStack>
    </Host>
  );
}
