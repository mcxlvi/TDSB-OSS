import { Host, List, NavigationStack, Section, Text, VStack } from "@expo/ui/swift-ui";
import { font, listSectionSpacing, navigationTitle } from "@expo/ui/swift-ui/modifiers";

export default function News() {
  return (
    <Host style={{ flex: 1 }}>
      <NavigationStack>
        <List modifiers={[navigationTitle("News"), listSectionSpacing("compact")]}>
          <Section>
            <VStack alignment="leading" spacing={8}>
              <Text modifiers={[font({ textStyle: "headline" })]}>Title</Text>
              <Text modifiers={[font({ textStyle: "subheadline" })]}>Description</Text>
              <Text modifiers={[font({ textStyle: "caption" })]}>Date</Text>
            </VStack>
          </Section>
          <Section>
            <VStack alignment="leading" spacing={8}>
              <Text modifiers={[font({ textStyle: "headline" })]}>Title</Text>
              <Text modifiers={[font({ textStyle: "subheadline" })]}>Description</Text>
              <Text modifiers={[font({ textStyle: "caption" })]}>Date</Text>
            </VStack>
          </Section>
          <Section>
            <VStack alignment="leading" spacing={8}>
              <Text modifiers={[font({ textStyle: "headline" })]}>Title</Text>
              <Text modifiers={[font({ textStyle: "subheadline" })]}>Description</Text>
              <Text modifiers={[font({ textStyle: "caption" })]}>Date</Text>
            </VStack>
          </Section>
        </List>
      </NavigationStack>
    </Host>
  );
}
