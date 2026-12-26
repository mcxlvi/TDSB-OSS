import {
  buttonStyle,
  controlSize,
  font,
  frame,
  glassEffect,
  listRowBackground,
  listRowInsets,
  padding,
} from "@expo/ui/swift-ui/modifiers";

export const glassFieldModifiers = [
  padding({ horizontal: 20, vertical: 14 }),
  glassEffect({ glass: { variant: "regular", interactive: true }, shape: "capsule" }),
  listRowBackground("#00000000"),
  listRowInsets({ top: 0, leading: 0, trailing: 0, bottom: 0 }),
];

export const glassButtonModifiers = [
  buttonStyle("glassProminent"),
  controlSize("large"),
  listRowInsets({ top: 0, leading: 0, trailing: 0, bottom: 0 }),
];

export const glassButtonTextModifiers = [frame({ maxWidth: Infinity }), font({ weight: "bold" })];
