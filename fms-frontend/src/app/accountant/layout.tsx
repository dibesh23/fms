"use client";

import { useRoleGuard } from "@/hooks/useRoleGuard";
import { AccountantNav } from "@/components/layout/AccountantNav";

export default function AccountantLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated } = useRoleGuard();

  if (!isAuthenticated) {
    return null; // useRoleGuard redirects; avoid flashing content
  }

  return (
    <div className="flex">
      <AccountantNav />
      <main className="flex-1 bg-gray-50 min-h-screen p-8">{children}</main>
    </div>
  );
}
