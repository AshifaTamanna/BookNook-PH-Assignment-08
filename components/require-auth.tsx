"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth-provider";
import LoadingState from "@/components/loading-state";

export default function RequireAuth({ children }: { children: ReactNode }) {
  const { user, isPending } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isPending && !user) {
      router.replace("/login");
    }
  }, [isPending, router, user]);

  if (isPending || !user) {
    return <LoadingState label="Checking your account..." />;
  }

  return children;
}
