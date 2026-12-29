import { useQuery, type UseQueryResult } from "@tanstack/react-query";

import { getSchoolTimetable } from "@/lib/api";
import { SchoolCourse } from "@/types/school";
import type { UserInfo } from "@/types/user";

export function useSchoolTimetable(
  session: string | null | undefined,
  userInfo: UserInfo | null | undefined,
  date: string,
): UseQueryResult<SchoolCourse[], Error> {
  return useQuery({
    queryKey: ["schoolTimetable", userInfo?.userId, userInfo?.schoolCode, date],
    queryFn: async () => {
      if (!session || !userInfo?.schoolCode)
        throw new Error("Not signed in or user has no schools.");
      return getSchoolTimetable(session, userInfo.schoolCode, date);
    },
    enabled: !!session && !!userInfo?.schoolCode,
  });
}
