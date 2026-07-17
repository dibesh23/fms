"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./useAuth";
import { useAuthCheck } from "@/components/common/AuthInitializer";

export function useRoleGuard() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const { isChecking } = useAuthCheck();

  useEffect(() => {
    // Don't redirect until the session restore attempt has completed
    if (isChecking) return;
    if (!isAuthenticated) {
      router.push("/auth/login");
    }
  }, [isChecking, isAuthenticated, router]);

  return { isAuthenticated, isChecking };
}
