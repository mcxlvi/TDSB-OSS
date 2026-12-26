import { TextField, type TextFieldProps } from "@expo/ui/swift-ui";

import { glassFieldModifiers } from "@/constants/ui-modifiers";

export default function GlassTextField({ modifiers = [], ...props }: TextFieldProps) {
  return <TextField modifiers={[...glassFieldModifiers, ...modifiers]} {...props} />;
}
