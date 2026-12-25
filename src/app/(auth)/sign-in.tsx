import { Button, Host, List, SecureField, TextField } from "@expo/ui/swift-ui";
import { useState } from "react";

import { useSession } from "@/auth/session-context";

export default function SignIn() {
  const { signIn } = useSession();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <Host style={{ flex: 1 }}>
      <List>
        <TextField placeholder="Username" onTextChange={setUsername} />
        <SecureField placeholder="Password" onTextChange={setPassword} />
        <Button
          label="Sign In"
          onPress={async () => {
            await signIn(username, password);
          }}
        />
      </List>
    </Host>
  );
}
