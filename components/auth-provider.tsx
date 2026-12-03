"use client";

import {
  createContext,
  useContext,
  useMemo,
  type ReactNode,
} from "react";
import { authClient } from "@/lib/auth-client";

export type BookNookUser = {
  name: string;
  email: string;
  image?: string | null;
  phoneNumber?: string | null;
  address?: string | null;
};

type AuthContextValue = {
  user: BookNookUser | null;
  isPending: boolean;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user ?? null;

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isPending,
      signOut: async () => {
        const { error } = await authClient.signOut();
        if (error) {
          throw new Error(error.message);
        }
      },
    }),
    [user, isPending],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (context === null) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }

  return context;
}
