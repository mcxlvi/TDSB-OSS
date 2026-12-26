import { SecureField, type SecureFieldProps } from "@expo/ui/swift-ui";

import { glassFieldModifiers } from "@/constants/ui-modifiers";

export default function GlassSecureField({ modifiers = [], ...props }: SecureFieldProps) {
  return <SecureField modifiers={[...glassFieldModifiers, ...modifiers]} {...props} />;
}
