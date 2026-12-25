import { Host, List, Text } from "@expo/ui/swift-ui";

import { useUserInfo } from "@/hooks/useUserInfo";

export default function Home() {
  const { data } = useUserInfo();

  return (
    <Host style={{ flex: 1 }}>
      <List>
        <Text>Welcome {data?.firstName || "User"}</Text>
      </List>
    </Host>
  );
}
