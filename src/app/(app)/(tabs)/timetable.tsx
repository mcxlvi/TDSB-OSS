import { Host, List, NavigationStack, Section, Text, VStack } from "@expo/ui/swift-ui";
import { font, listSectionSpacing, navigationTitle } from "@expo/ui/swift-ui/modifiers";
import { useQuery } from "@tanstack/react-query";

import { useSession } from "@/auth/session-context";
import { useUserInfo } from "@/hooks/useUserInfo";
import { getSchoolTimetable } from "@/lib/api";
import { convertDateToDDMMYYYY, convertDateToLocalHourMinute } from "@/lib/utils";

export default function Timetable() {
  const { session } = useSession();
  const userInfoQuery = useUserInfo();
  const userInfo = userInfoQuery.data;

  const date = convertDateToDDMMYYYY(new Date());

  const { data } = useQuery({
    queryKey: ["schoolTimetable", userInfo?.userId, userInfo?.schoolCode, date],
    queryFn: async () => {
      if (!session || !userInfo?.schoolCode)
        throw new Error("Not signed in or user has no schools.");
      return getSchoolTimetable(session, userInfo.schoolCode, date);
    },
    enabled: !!session && !!userInfo?.schoolCode,
  });

  return (
    <Host style={{ flex: 1 }}>
      <NavigationStack>
        <List modifiers={[navigationTitle("Timetable"), listSectionSpacing("compact")]}>
          {data?.length === 0 && <Text>No classes today.</Text>}
          {data?.map((course) => {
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
                    <Text modifiers={[font({ textStyle: "subheadline" })]}>
                      {course.teacherName}
                    </Text>
                  </VStack>
                  <Text modifiers={[font({ textStyle: "caption" })]}>
                    {startTime} - {endTime}
                  </Text>
                </VStack>
              </Section>
            );
          })}
        </List>
      </NavigationStack>
    </Host>
  );
}
