import { Host, List, NavigationStack, Section, Text, VStack } from "@expo/ui/swift-ui";
import { font, listSectionSpacing, navigationTitle } from "@expo/ui/swift-ui/modifiers";

export default function Timetable() {
  return (
    <Host style={{ flex: 1 }}>
      <NavigationStack>
        <List modifiers={[navigationTitle("Timetable"), listSectionSpacing("compact")]}>
          <Section>
            <VStack alignment="leading" spacing={16}>
              <Text modifiers={[font({ textStyle: "headline" })]}>Period 1</Text>
              <Text modifiers={[font({ textStyle: "subheadline" })]}>Description</Text>
              <Text modifiers={[font({ textStyle: "caption" })]}>Time</Text>
            </VStack>
          </Section>
          <Section>
            <VStack alignment="leading" spacing={16}>
              <Text modifiers={[font({ textStyle: "headline" })]}>Period 2</Text>
              <Text modifiers={[font({ textStyle: "subheadline" })]}>Description</Text>
              <Text modifiers={[font({ textStyle: "caption" })]}>Time</Text>
            </VStack>
          </Section>
          <Section>
            <VStack alignment="leading" spacing={16}>
              <Text modifiers={[font({ textStyle: "headline" })]}>Period 3</Text>
              <Text modifiers={[font({ textStyle: "subheadline" })]}>Description</Text>
              <Text modifiers={[font({ textStyle: "caption" })]}>Time</Text>
            </VStack>
          </Section>
          <Section>
            <VStack alignment="leading" spacing={16}>
              <Text modifiers={[font({ textStyle: "headline" })]}>Period 4</Text>
              <Text modifiers={[font({ textStyle: "subheadline" })]}>Description</Text>
              <Text modifiers={[font({ textStyle: "caption" })]}>Time</Text>
            </VStack>
          </Section>
        </List>
      </NavigationStack>
    </Host>
  );
}
