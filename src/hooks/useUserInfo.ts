import { useQuery, type UseQueryResult } from "@tanstack/react-query";

import { getUserInfo } from "@/lib/api";
import type { UserInfo } from "@/types/user";

export function useUserInfo(session: string | null | undefined): UseQueryResult<UserInfo, Error> {
  return useQuery({
    queryKey: ["userInfo"],
    queryFn: async () => {
      if (!session) throw new Error("Not signed in.");
      return getUserInfo(session);
    },
    enabled: !!session,
  });
}
