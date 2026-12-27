import {
  contentShape,
  type ModifierConfig,
  onTapGesture,
  shapes,
} from "@expo/ui/swift-ui/modifiers";
import type { RefObject } from "react";

export function focusFieldOnTap(ref: RefObject<{ focus: () => void } | null>): ModifierConfig[] {
  return [contentShape(shapes.capsule()), onTapGesture(() => ref.current?.focus())];
}
