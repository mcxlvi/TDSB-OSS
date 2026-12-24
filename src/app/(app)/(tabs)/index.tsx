import { Host, List, NavigationStack, Text } from "@expo/ui/swift-ui";
import { navigationTitle } from "@expo/ui/swift-ui/modifiers";

import { useUserInfo } from "@/hooks/useUserInfo";

export default function Home() {
  const { data } = useUserInfo();

  return (
    <Host style={{ flex: 1 }}>
      <NavigationStack>
        <List modifiers={[navigationTitle("Home")]}>
          <Text>Welcome {data?.firstName || "User"}</Text>
        </List>
      </NavigationStack>
    </Host>
  );
}
