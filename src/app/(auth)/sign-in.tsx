import { Button, Host, List, NavigationStack } from "@expo/ui/swift-ui";
import { navigationTitle } from "@expo/ui/swift-ui/modifiers";

import { useSession } from "@/auth/session-context";

export default function SignIn() {
  const { signIn } = useSession();

  return (
    <Host style={{ flex: 1 }}>
      <NavigationStack>
        <List modifiers={[navigationTitle("Sign In")]}>
          <Button
            label="Sign In"
            onPress={signIn}
          />
        </List>
      </NavigationStack>
    </Host>
  );
}
