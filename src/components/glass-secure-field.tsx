import { SecureField, SecureFieldRef, type SecureFieldProps } from "@expo/ui/swift-ui";
import { useRef } from "react";

import { glassFieldModifiers } from "@/constants/ui-modifiers";
import { useMergedRefs } from "@/hooks/useMergedRefs";
import { focusFieldOnTap } from "@/lib/modifiers";

export default function GlassSecureField({ ref, modifiers = [], ...props }: SecureFieldProps) {
  const internalRef = useRef<SecureFieldRef>(null);
  const mergedRef = useMergedRefs(internalRef, ref);

  return (
    <SecureField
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
