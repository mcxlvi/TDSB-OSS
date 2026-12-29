import { useQuery, type UseQueryResult } from "@tanstack/react-query";

import { getSchoolNews } from "@/lib/api";
import { SchoolNews } from "@/types/school";
import type { UserInfo } from "@/types/user";

export function useSchoolNews(
  session: string | null | undefined,
  userInfo: UserInfo | null | undefined,
  offset: number = 0,
  amount: number = 10,
): UseQueryResult<SchoolNews[], Error> {
  return useQuery({
    queryKey: ["schoolNews", userInfo?.userId, userInfo?.schoolCode, offset, amount],
    queryFn: async () => {
      if (!session || !userInfo?.schoolCode)
        throw new Error("Not signed in or user has no schools.");
      return getSchoolNews(session, userInfo.schoolCode, offset, amount);
    },
    enabled: !!session && !!userInfo?.schoolCode,
  });
}
