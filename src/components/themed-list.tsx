import { Group, List, ListProps } from "@expo/ui/swift-ui";
import { listRowBackground, scrollContentBackground } from "@expo/ui/swift-ui/modifiers";
import { useColorScheme } from "react-native";

import { darkTheme, lightTheme } from "@/constants/theme";

export default function ThemedList({ modifiers = [], children, ...props }: ListProps) {
  const theme = useColorScheme() === "dark" ? darkTheme : lightTheme;

  return (
    <List modifiers={[scrollContentBackground("hidden"), ...modifiers]} {...props}>
      <Group modifiers={[listRowBackground(theme.card)]}>{children}</Group>
    </List>
  );
}
