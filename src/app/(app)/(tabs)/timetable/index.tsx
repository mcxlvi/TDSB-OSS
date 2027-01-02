import { Section, Text, VStack } from "@expo/ui/swift-ui";
import { font, listSectionSpacing } from "@expo/ui/swift-ui/modifiers";

import LoadingText from "@/components/loading-text";
import ThemedHost from "@/components/themed-host";
import ThemedList from "@/components/themed-list";
import { useSchoolTimetable } from "@/hooks/useSchoolTimetable";
import { useSession } from "@/hooks/useSession";
import { useUserInfo } from "@/hooks/useUserInfo";
import { convertDateToDDMMYYYY, convertDateToLocalHourMinute } from "@/lib/utils";

export default function Timetable() {
  const today = convertDateToDDMMYYYY(new Date());

  const { session } = useSession();
  const {
    data: userInfo,
    isLoading: isUserInfoLoading,
    error: userInfoError,
  } = useUserInfo(session);
  const {
    data: timetable,
    isLoading: isTimetableLoading,
    error: timetableError,
  } = useSchoolTimetable(session, userInfo, today);

  return (
    <ThemedHost>
      <ThemedList modifiers={[listSectionSpacing("compact")]}>
        {isUserInfoLoading || (isTimetableLoading && <LoadingText />)}
        {(userInfoError || timetableError) && <Text>Something went wrong.</Text>}
        {timetable?.length === 0 && <Text>No classes today.</Text>}
        {timetable?.map((course) => {
          const startTime = convertDateToLocalHourMinute(new Date(course.startTime), true);
          const endTime = convertDateToLocalHourMinute(new Date(course.endTime), true);

          return (
            <Section key={course.period}>
              <VStack alignment="leading" spacing={16}>
                <Text modifiers={[font({ textStyle: "headline" })]}>{course.className}</Text>
                <VStack alignment="leading" spacing={4}>
                  <Text modifiers={[font({ textStyle: "subheadline" })]}>
                    Room {course.roomNumber}
                  </Text>
                  <Text modifiers={[font({ textStyle: "subheadline" })]}>{course.teacherName}</Text>
                </VStack>
                <Text modifiers={[font({ textStyle: "caption" })]}>
                  {startTime} - {endTime}
                </Text>
              </VStack>
            </Section>
          );
        })}
      </ThemedList>
    </ThemedHost>
  );
}
