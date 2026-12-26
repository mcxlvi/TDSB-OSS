import { Button, Form, Host, Section, SecureField, Text, TextField } from "@expo/ui/swift-ui";
import {
  buttonStyle,
  controlSize,
  font,
  frame,
  glassEffect,
  listRowBackground,
  listRowInsets,
  padding,
  textContentType,
} from "@expo/ui/swift-ui/modifiers";
import { useState } from "react";

import { useSession } from "@/auth/session-context";

export default function SignIn() {
  const { signIn } = useSession();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <Host style={{ flex: 1 }}>
      <Form>
        <Section title="Your Student ID">
          <TextField
            modifiers={[
              padding({ horizontal: 20, vertical: 14 }),
              glassEffect({ glass: { variant: "regular" }, shape: "capsule" }),
              listRowBackground("#00000000"),
              listRowInsets({ top: 0, leading: 0, trailing: 0, bottom: 0 }),
              textContentType("username"),
            ]}
            placeholder="Student ID"
            onTextChange={setUsername}
          />
        </Section>
        <Section title="Your Password">
          <SecureField
            modifiers={[
              padding({ horizontal: 20, vertical: 14 }),
              glassEffect({ glass: { variant: "regular" }, shape: "capsule" }),
              listRowBackground("#00000000"),
              listRowInsets({ top: 0, leading: 0, trailing: 0, bottom: 0 }),
              textContentType("password"),
            ]}
            placeholder="Password"
            onTextChange={setPassword}
          />
        </Section>
        <Section>
          <Button
            modifiers={[
              buttonStyle("glassProminent"),
              controlSize("large"),
              listRowInsets({ top: 0, leading: 0, trailing: 0, bottom: 0 }),
            ]}
            onPress={async () => {
              await signIn(username, password);
            }}>
            <Text modifiers={[frame({ maxWidth: Infinity }), font({ weight: "bold" })]}>
              Sign In
            </Text>
          </Button>
        </Section>
      </Form>
    </Host>
  );
}
