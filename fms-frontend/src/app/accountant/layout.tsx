"use client";

import { useRoleGuard } from "@/hooks/useRoleGuard";
import { AccountantNav } from "@/components/layout/AccountantNav";
import { NotificationBell } from "@/components/layout/NotificationBell";
import { ProfileAvatar } from "@/components/layout/ProfileAvatar";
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
    <div>
      <AccountantNav />
      <ReminderNotification />
      <div className="ml-60 min-h-screen bg-gray-50">
        <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-end px-6 gap-2">
          <NotificationBell />
          <ProfileAvatar />
        </header>
        <main className="p-8">{children}</main>
      </div>
    </div>
  );
}
