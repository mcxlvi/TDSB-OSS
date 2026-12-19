import { Button, Host, List, NavigationStack, Text } from "@expo/ui/swift-ui";
import { navigationTitle } from "@expo/ui/swift-ui/modifiers";
import { Link } from "expo-router";

export default function More() {
  return (
    <Host style={{ flex: 1 }}>
      <NavigationStack>
        <List modifiers={[navigationTitle("More")]}>
          <Text>More</Text>
        </List>
      </NavigationStack>
    </Host>
  );
}
