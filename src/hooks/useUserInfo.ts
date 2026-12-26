import { useQuery, type UseQueryResult } from "@tanstack/react-query";

import { useSession } from "@/hooks/useSession";
import { getUserInfo } from "@/lib/api";
import type { UserInfo } from "@/types/user";

export function useUserInfo(): UseQueryResult<UserInfo, Error> {
  const { session } = useSession();

  return useQuery({
    queryKey: ["userInfo"],
    queryFn: async () => {
      if (!session) throw new Error("Not signed in.");
      return getUserInfo(session);
    },
    enabled: !!session,
  });
}
