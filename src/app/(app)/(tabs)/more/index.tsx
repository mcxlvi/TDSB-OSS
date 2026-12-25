import { Button, Host, List } from "@expo/ui/swift-ui";

import { useSession } from "@/auth/session-context";

export default function More() {
  const { signOut } = useSession();

  return (
    <Host style={{ flex: 1 }}>
      <List>
        <Button label="Sign Out" onPress={signOut} />
      </List>
    </Host>
  );
}
