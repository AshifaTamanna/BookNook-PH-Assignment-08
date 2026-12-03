"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type BookNookUser = {
  name: string;
  email: string;
};

type AuthContextValue = {
  user: BookNookUser | null;
  signIn: (user: BookNookUser) => void;
  signOut: () => void;
};

const storageKey = "booknook-demo-user";
const authChangeEvent = "booknook-auth-change";
const AuthContext = createContext<AuthContextValue | null>(null);

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(authChangeEvent, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(authChangeEvent, callback);
  };
}

function getSnapshot() {
  return typeof window === "undefined"
    ? null
    : window.localStorage.getItem(storageKey);
}

function getServerSnapshot() {
  return null;
}

function parseUser(snapshot: string | null): BookNookUser | null {
  if (snapshot === null) {
    return null;
  }

  const parsed: unknown = JSON.parse(snapshot);

  if (
    typeof parsed !== "object" ||
    parsed === null ||
    !("name" in parsed) ||
    typeof parsed.name !== "string" ||
    !("email" in parsed) ||
    typeof parsed.email !== "string"
  ) {
    throw new Error("Stored BookNook demo profile is invalid.");
  }

  return { name: parsed.name, email: parsed.email };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const user = useMemo(() => parseUser(snapshot), [snapshot]);

  const signIn = useCallback((nextUser: BookNookUser) => {
    window.localStorage.setItem(storageKey, JSON.stringify(nextUser));
    window.dispatchEvent(new Event(authChangeEvent));
  }, []);

  const signOut = useCallback(() => {
    window.localStorage.removeItem(storageKey);
    window.dispatchEvent(new Event(authChangeEvent));
  }, []);

  const value = useMemo(
    () => ({ user, signIn, signOut }),
    [user, signIn, signOut],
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
