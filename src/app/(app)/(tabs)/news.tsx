import { Host, List, NavigationStack, Section, Text, VStack } from "@expo/ui/swift-ui";
import { font, listSectionSpacing, navigationTitle } from "@expo/ui/swift-ui/modifiers";
import { useEffect, useState } from "react";

import { useSession } from "@/auth/session-context";
import { getSchoolNews, getUserInfo } from "@/lib/api";
import { SchoolNews } from "@/types/school";

export default function News() {
  const { session } = useSession();
  const [schoolNews, setSchoolNews] = useState<SchoolNews[] | null>(null);

  useEffect(() => {
    if (!session) return;

    let canceled = false;

    async function loadSchoolNews(token: string) {
      const userInfo = await getUserInfo(token);
      const schoolNews = await getSchoolNews(token, userInfo.schoolCode, 0, 10);

      if (!canceled) setSchoolNews(schoolNews);
    }

    loadSchoolNews(session);

    return () => {
      canceled = true;
    };
  }, [session]);

  return (
    <Host style={{ flex: 1 }}>
      <NavigationStack>
        <List modifiers={[navigationTitle("News"), listSectionSpacing("compact")]}>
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
      </NavigationStack>
    </Host>
  );
}
