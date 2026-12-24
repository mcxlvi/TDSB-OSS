import { useQuery } from "@tanstack/react-query";

import { useSession } from "@/auth/session-context";
import { getUserInfo } from "@/lib/api";

export function useUserInfo() {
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
