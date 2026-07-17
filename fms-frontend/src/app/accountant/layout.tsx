"use client";

import { useRoleGuard } from "@/hooks/useRoleGuard";
import { AccountantNav } from "@/components/layout/AccountantNav";

export default function AccountantLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, isChecking } = useRoleGuard();

  // Still checking session — show nothing to avoid layout flash
  if (isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center text-sm text-gray-400">
        Loading...
      </div>
    );
  }

  // Not authenticated — useRoleGuard is redirecting
  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <AccountantNav />
      <main className="ml-60 min-h-screen p-8 text-gray-900">{children}</main>
    </div>
  );
}
