import { Button, type ButtonProps, Text } from "@expo/ui/swift-ui";

import { glassButtonModifiers, glassButtonTextModifiers } from "@/constants/ui-modifiers";

export default function GlassButton({ label, modifiers = [], children, ...props }: ButtonProps) {
  return (
    <Button modifiers={[...glassButtonModifiers, ...modifiers]} {...props}>
      {label ? <Text modifiers={glassButtonTextModifiers}>{label}</Text> : children}
    </Button>
  );
}
