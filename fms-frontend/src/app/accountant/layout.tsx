"use client";

import { useRoleGuard } from "@/hooks/useRoleGuard";
import { AccountantNav } from "@/components/layout/AccountantNav";
import { ReminderNotification } from "@/components/common/ReminderNotification";

export default function AccountantLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, isChecking } = useRoleGuard();

  if (isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center text-sm text-gray-400">
        Loading...
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <AccountantNav />
      <ReminderNotification />
      <main className="ml-60 min-h-screen p-8 text-gray-900">{children}</main>
    </div>
  );
}
