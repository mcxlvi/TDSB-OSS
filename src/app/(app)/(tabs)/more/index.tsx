import { Button } from "@expo/ui/swift-ui";

import ThemedHost from "@/components/themed-host";
import ThemedList from "@/components/themed-list";
import { useSession } from "@/hooks/useSession";

export default function More() {
  const { signOut } = useSession();

  return (
    <ThemedHost>
      <ThemedList>
        <Button label="Sign Out" onPress={signOut} />
      </ThemedList>
    </ThemedHost>
  );
}
