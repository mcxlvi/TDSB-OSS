import { Form, FormProps, Group } from "@expo/ui/swift-ui";
import { listRowBackground, scrollContentBackground } from "@expo/ui/swift-ui/modifiers";
import { useColorScheme } from "react-native";

import { darkTheme, lightTheme } from "@/constants/theme";

export default function ThemedForm({ modifiers = [], children, ...props }: FormProps) {
  const theme = useColorScheme() === "dark" ? darkTheme : lightTheme;

  return (
    <Form modifiers={[scrollContentBackground("hidden"), ...modifiers]} {...props}>
      <Group modifiers={[listRowBackground(theme.card)]}>{children}</Group>
    </Form>
  );
}
