import { Host, List, NavigationStack, Text } from "@expo/ui/swift-ui";
import { navigationTitle } from "@expo/ui/swift-ui/modifiers";
import { useEffect, useState } from "react";

import { useSession } from "@/auth/session-context";
import { getUserInfo } from "@/lib/api";

export default function Home() {
  const { session } = useSession();
  const [userInfo, setUserInfo] = useState<any>(null);

  useEffect(() => {
    if (!session) return;

    getUserInfo(session).then(setUserInfo)
  }, [session]);

  return (
    <Host style={{ flex: 1 }}>
      <NavigationStack>
        <List modifiers={[navigationTitle("Home")]}>
          <Text>Welcome {userInfo?.SchoolCodeList[0].StudentInfo.FirstName || "User"}</Text>
        </List>
      </NavigationStack>
    </Host>
  );
}
