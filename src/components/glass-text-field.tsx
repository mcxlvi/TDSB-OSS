import { TextField, type TextFieldProps, type TextFieldRef } from "@expo/ui/swift-ui";
import { useRef } from "react";

import { glassFieldModifiers } from "@/constants/ui-modifiers";
import { useMergedRefs } from "@/hooks/useMergedRefs";
import { focusFieldOnTap } from "@/lib/modifiers";

export default function GlassTextField({ ref, modifiers = [], ...props }: TextFieldProps) {
  const internalRef = useRef<TextFieldRef>(null);
  const mergedRef = useMergedRefs(internalRef, ref);

  return (
    <TextField
      ref={mergedRef}
      modifiers={[
        ...glassFieldModifiers,
        // eslint-disable-next-line react-hooks/refs -- linter being dumb
        ...focusFieldOnTap(internalRef),
        ...modifiers,
      ]}
      {...props}
    />
  );
}
