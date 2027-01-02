import { Host, HostProps } from "@expo/ui/swift-ui";
import { useColorScheme } from "react-native";

import { darkTheme, lightTheme } from "@/constants/theme";

export default function ThemedHost({ style = {}, children, ...props }: HostProps) {
  const theme = useColorScheme() === "dark" ? darkTheme : lightTheme;

  return (
    <Host style={{ flex: 1, backgroundColor: theme.background, ...style }} {...props}>
      {children}
    </Host>
  );
}
