import { Host, List, Section, Text, VStack } from "@expo/ui/swift-ui";
import { font, listSectionSpacing } from "@expo/ui/swift-ui/modifiers";

import LoadingText from "@/components/loading-text";
import { useSchoolNews } from "@/hooks/useSchoolNews";
import { useSession } from "@/hooks/useSession";
import { useUserInfo } from "@/hooks/useUserInfo";

export default function News() {
  const { session } = useSession();
  const {
    data: userInfo,
    isLoading: isUserInfoLoading,
    error: userInfoError,
  } = useUserInfo(session);
  const {
    data: schoolNews,
    isLoading: isSchoolNewsLoading,
    error: schoolNewsError,
  } = useSchoolNews(session, userInfo);

  return (
    <Host style={{ flex: 1 }}>
      <List modifiers={[listSectionSpacing("compact")]}>
        {(isUserInfoLoading || isSchoolNewsLoading) && <LoadingText />}
        {(userInfoError || schoolNewsError) && <Text>Something went wrong.</Text>}
        {schoolNews?.map((newsItem) => (
          <Section key={newsItem.title}>
            <VStack alignment="leading" spacing={8}>
              <Text modifiers={[font({ textStyle: "headline" })]}>{newsItem.title}</Text>
              <Text modifiers={[font({ textStyle: "subheadline" })]}>{newsItem.body}</Text>
              <Text modifiers={[font({ textStyle: "caption" })]}>{newsItem.publishedDate}</Text>
            </VStack>
          </Section>
        ))}
      </List>
    </Host>
  );
}
