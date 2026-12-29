import { Button, Host, List, Section, Text } from "@expo/ui/swift-ui";
import { useRouter } from "expo-router";

import LoadingText from "@/components/loading-text";
import { useSchoolNews } from "@/hooks/useSchoolNews";
import { useSchoolTimetable } from "@/hooks/useSchoolTimetable";
import { useSession } from "@/hooks/useSession";
import { useUserInfo } from "@/hooks/useUserInfo";
import { convertDateToDDMMYYYY, convertDateToLocalHourMinute } from "@/lib/utils";

export default function Home() {
  const today = convertDateToDDMMYYYY(new Date());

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
  const {
    data: schoolTimetable,
    isLoading: isSchoolTimetableLoading,
    error: schoolTimetableError,
  } = useSchoolTimetable(session, userInfo, today);
  const router = useRouter();

  return (
    <Host style={{ flex: 1 }}>
      <List>
        {isUserInfoLoading && <LoadingText />}
        {userInfoError && <Text>Something went wrong loading user information.</Text>}
        <Section title="Today's Classes">
          {isSchoolTimetableLoading && <LoadingText />}
          {schoolTimetableError && <Text>Something went wrong.</Text>}
          {schoolTimetable?.length === 0 && <Text>No classes today.</Text>}
          {schoolTimetable?.map((course) => (
            <Text key={course.period}>
              {convertDateToLocalHourMinute(new Date(course.startTime), true)} - {course.classCode}
            </Text>
          ))}
        </Section>
        <Section title="News">
          {isSchoolNewsLoading && <LoadingText />}
          {schoolNewsError && <Text>Something went wrong.</Text>}
          {schoolNews?.slice(0, 3).map((news) => (
            <Text key={news.title}>{news.title}</Text>
          ))}
          <Button label="See All" onPress={() => router.push("/news")} />
        </Section>
      </List>
    </Host>
  );
}
