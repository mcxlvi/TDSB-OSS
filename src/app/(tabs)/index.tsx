import { Host, List, NavigationStack, Text } from "@expo/ui/swift-ui";
import { navigationTitle } from "@expo/ui/swift-ui/modifiers";

export default function Index() {
  return (
    <Host style={{ flex: 1 }}>
      <NavigationStack>
        <List modifiers={[navigationTitle("Home")]}>
          <Text>Home</Text>
        </List>
      </NavigationStack>
    </Host>
  );
}
