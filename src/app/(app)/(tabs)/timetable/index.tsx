import { Host, List, Section, Text, VStack } from "@expo/ui/swift-ui";
import { font, listSectionSpacing } from "@expo/ui/swift-ui/modifiers";

import { useSchoolTimetable } from "@/hooks/useSchoolTimetable";
import { useSession } from "@/hooks/useSession";
import { useUserInfo } from "@/hooks/useUserInfo";
import { convertDateToDDMMYYYY, convertDateToLocalHourMinute } from "@/lib/utils";

export default function Timetable() {
  const today = convertDateToDDMMYYYY(new Date());

  const { session } = useSession();
  const userInfoQuery = useUserInfo(session);
  const userInfo = userInfoQuery.data;
  const schoolTimetableQuery = useSchoolTimetable(session, userInfo, today);
  const courses = schoolTimetableQuery.data;

  return (
    <Host style={{ flex: 1 }}>
      <List modifiers={[listSectionSpacing("compact")]}>
        {courses?.length === 0 && <Text>No classes today.</Text>}
        {courses?.map((course) => {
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
      </List>
    </Host>
  );
}
