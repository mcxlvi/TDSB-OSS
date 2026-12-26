import { Form, Host, Section } from "@expo/ui/swift-ui";
import { useState } from "react";

import GlassButton from "@/components/glass-button";
import GlassSecureField from "@/components/glass-secure-field";
import GlassTextField from "@/components/glass-text-field";
import { useSession } from "@/hooks/useSession";

export default function SignIn() {
  const { signIn } = useSession();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <Host style={{ flex: 1 }}>
      <Form>
        <Section title="Your Student ID">
          <GlassTextField placeholder="Student ID" onTextChange={setUsername} />
        </Section>
        <Section title="Your Password">
          <GlassSecureField placeholder="Password" onTextChange={setPassword} />
        </Section>
        <Section>
          <GlassButton
            onPress={async () => {
              await signIn(username, password);
            }}
            label="Sign In"
          />
        </Section>
      </Form>
    </Host>
  );
}
