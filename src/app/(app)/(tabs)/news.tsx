import { Host, List, NavigationStack, Section, Text, VStack } from "@expo/ui/swift-ui";
import { font, listSectionSpacing, navigationTitle } from "@expo/ui/swift-ui/modifiers";
import { useQuery } from "@tanstack/react-query";

import { useSession } from "@/auth/session-context";
import { useUserInfo } from "@/hooks/useUserInfo";
import { getSchoolNews } from "@/lib/api";

export default function News() {
  const { session } = useSession();
  const userInfoQuery = useUserInfo();
  const userInfo = userInfoQuery.data;

  const { data } = useQuery({
    queryKey: ["schoolNews", userInfo?.userId, userInfo?.schoolCode],
    queryFn: async () => {
      if (!session || !userInfo?.schoolCode)
        throw new Error("Not signed in or user has no schools.");
      return getSchoolNews(session, userInfo.schoolCode, 0, 10);
    },
    enabled: !!session && !!userInfo?.schoolCode,
  });

  return (
    <Host style={{ flex: 1 }}>
      <NavigationStack>
        <List modifiers={[navigationTitle("News"), listSectionSpacing("compact")]}>
          {data?.map((newsItem) => (
            <Section key={newsItem.title}>
              <VStack alignment="leading" spacing={8}>
                <Text modifiers={[font({ textStyle: "headline" })]}>{newsItem.title}</Text>
                <Text modifiers={[font({ textStyle: "subheadline" })]}>{newsItem.body}</Text>
                <Text modifiers={[font({ textStyle: "caption" })]}>{newsItem.publishedDate}</Text>
              </VStack>
            </Section>
          ))}
        </List>
      </NavigationStack>
    </Host>
  );
}
