import { useQueryClient } from "@tanstack/react-query";
import { createContext, use, type PropsWithChildren } from "react";

import { useStorageState } from "@/hooks/useStorageState";
import { ApiError, getUserInfo, signIn, signOut } from "@/lib/api";

const AuthContext = createContext<{
  signIn: (username: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  session?: string | null;
  isLoading: boolean;
} | null>(null);

export function useSession() {
  const session = use(AuthContext);
  if (!session) {
    throw new Error("useSession must be wrapped in a <SessionProvider />");
  }

  return session;
}

export function SessionProvider({ children }: PropsWithChildren) {
  const [[isLoading, session], setSession] = useStorageState("session");
  const queryClient = useQueryClient();

  return (
    <AuthContext.Provider
      value={{
        signIn: async (username, password) => {
          const token = await signIn(username, password);
          const userInfo = await getUserInfo(token);

          // idk how teacher accounts work
          if (!userInfo.isStudent) {
            throw new ApiError("Unsupported account type.");
          }

          setSession(token);
        },
        signOut: async () => {
          if (session) {
            await signOut(session);
          }
          setSession(null);
          queryClient.clear();
        },
        session,
        isLoading,
      }}>
      {children}
    </AuthContext.Provider>
  );
}
