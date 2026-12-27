import { Form, Host, Section, type SecureFieldRef } from "@expo/ui/swift-ui";
import { disabled, onSubmit, submitLabel } from "@expo/ui/swift-ui/modifiers";
import { useRef, useState } from "react";

import GlassButton from "@/components/glass-button";
import GlassSecureField from "@/components/glass-secure-field";
import GlassTextField from "@/components/glass-text-field";
import { useSession } from "@/hooks/useSession";

export default function SignIn() {
  const { signIn } = useSession();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const passwordRef = useRef<SecureFieldRef>(null);

  const handleSignIn = async () => {
    if (username.length !== 9 || !password) return;
    await signIn(username, password);
  };

  return (
    <Host style={{ flex: 1 }}>
      <Form>
        <Section title="Your Student ID">
          <GlassTextField
            placeholder="Student ID"
            onTextChange={setUsername}
            // eslint-disable-next-line react-hooks/refs -- linter being dumb
            modifiers={[submitLabel("next"), onSubmit(() => passwordRef.current?.focus())]}
          />
        </Section>
        <Section title="Your Password">
          <GlassSecureField
            ref={passwordRef}
            placeholder="Password"
            onTextChange={setPassword}
            modifiers={[submitLabel("go"), onSubmit(handleSignIn)]}
          />
        </Section>
        <Section>
          <GlassButton
            label="Sign In"
            onPress={handleSignIn}
            modifiers={[disabled(username.length !== 9 || !password)]}
          />
        </Section>
      </Form>
    </Host>
  );
}
