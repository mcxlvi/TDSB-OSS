import { ProgressView, Section, Text, type SecureFieldRef } from "@expo/ui/swift-ui";
import {
  controlSize,
  disabled,
  foregroundStyle,
  frame,
  onSubmit,
  submitLabel,
  tint,
} from "@expo/ui/swift-ui/modifiers";
import { useRef, useState } from "react";

import GlassButton from "@/components/glass-button";
import GlassSecureField from "@/components/glass-secure-field";
import GlassTextField from "@/components/glass-text-field";
import ThemedForm from "@/components/themed-form";
import ThemedHost from "@/components/themed-host";
import { useSession } from "@/hooks/useSession";
import { ApiError } from "@/lib/api";

export default function SignIn() {
  const { signIn } = useSession();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const passwordRef = useRef<SecureFieldRef>(null);

  const handleSignIn = async () => {
    if (loading) return;
    if (!username) return setError("Student ID cannot be empty.");
    if (username.length !== 9) return setError("Student ID must be 9 digits.");
    if (!password) return setError("Password cannot be empty.");

    setError(null);
    setLoading(true);

    try {
      await signIn(username, password);
    } catch (error) {
      setError(
        error instanceof ApiError ? error.message : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ThemedHost>
      <ThemedForm>
        <Section title="Your Student ID">
          <GlassTextField
            placeholder="Student ID (9 digits)"
            onTextChange={setUsername}
            // eslint-disable-next-line react-hooks/refs -- linter being dumb
            modifiers={[submitLabel("next"), onSubmit(() => passwordRef.current?.focus())]}
          />
        </Section>
        <Section
          title="Your Password"
          footer={error ? <Text modifiers={[foregroundStyle("red")]}>{error}</Text> : undefined}>
          <GlassSecureField
            ref={passwordRef}
            placeholder="Password"
            onTextChange={setPassword}
            modifiers={[submitLabel("go"), onSubmit(handleSignIn)]}
          />
        </Section>
        <Section>
          <GlassButton
            label={loading ? undefined : "Sign In"}
            onPress={handleSignIn}
            modifiers={[disabled(!username.length || !password || loading)]}>
            <ProgressView
              modifiers={[controlSize("regular"), tint("white"), frame({ maxWidth: Infinity })]}
            />
          </GlassButton>
        </Section>
      </ThemedForm>
    </ThemedHost>
  );
}
