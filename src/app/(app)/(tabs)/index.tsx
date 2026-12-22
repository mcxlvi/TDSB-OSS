import { Host, List, NavigationStack, Text } from "@expo/ui/swift-ui";
import { navigationTitle } from "@expo/ui/swift-ui/modifiers";
import { useEffect, useState } from "react";

import { useSession } from "@/auth/session-context";
import { getUserInfo } from "@/lib/api";
import { UserInfo } from "@/types/user";

export default function Home() {
  const { session } = useSession();
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);

  useEffect(() => {
    if (!session) return;

    let canceled = false;

    async function loadUserInfo(token: string) {
      const userInfo = await getUserInfo(token);
      if (!canceled) setUserInfo(userInfo);
    }

    loadUserInfo(session);

    return () => {
      canceled = true;
    };
  }, [session]);

  return (
    <Host style={{ flex: 1 }}>
      <NavigationStack>
        <List modifiers={[navigationTitle("Home")]}>
          <Text>Welcome {userInfo?.firstName || "User"}</Text>
        </List>
      </NavigationStack>
    </Host>
  );
}
