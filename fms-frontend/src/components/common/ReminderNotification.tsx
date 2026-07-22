"use client";

import { useState } from "react";
import Link from "next/link";
import { useGetUpcomingRemindersQuery } from "@/store/api/dashboardApi";
import { formatDate } from "@/utils/formatDate";

const priorityDot: Record<string, string> = {
  HIGH: "bg-[#0F5132]",
  MEDIUM: "bg-green-400",
  LOW: "bg-green-200",
};

export function ReminderNotification() {
  const [dismissed, setDismissed] = useState(false);

  // Dashboard endpoint returns only reminders due within the next 7 days
  const { data } = useGetUpcomingRemindersQuery();
  const dueReminders = data?.data ?? [];

  if (dismissed || dueReminders.length === 0) return null;

  return (
    <div
      role="alert"
      aria-live="polite"
      className="fixed top-4 right-4 z-50 w-80 rounded-xl border border-green-200 bg-green-50 shadow-lg overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-green-100 border-b border-green-200">
        <div className="flex items-center gap-2">
          <span className="text-green-700 text-base" aria-hidden="true">
            🔔
          </span>
          <span className="text-sm font-semibold text-green-900">
            {dueReminders.length} Reminder
            {dueReminders.length > 1 ? "s" : ""} due this week
          </span>
        </div>
        <button
          onClick={() => setDismissed(true)}
          aria-label="Dismiss reminders"
          className="text-green-500 hover:text-green-800 text-lg leading-none"
        >
          ×
        </button>
      </div>

      {/* Reminder list — max 3 shown */}
      <ul className="divide-y divide-green-100 max-h-48 overflow-y-auto">
        {dueReminders.slice(0, 3).map((r) => (
          <li key={r.id} className="flex items-start gap-3 px-4 py-3">
            <span
              className={`mt-1.5 h-2 w-2 rounded-full shrink-0 ${priorityDot[r.priority]}`}
              aria-label={`${r.priority.toLowerCase()} priority`}
            />
            <div className="min-w-0">
              <p className="text-sm font-medium text-green-900 truncate">
                {r.title}
              </p>
              <p className="text-xs text-green-600 mt-0.5">
                {formatDate(r.reminderDate)}
              </p>
            </div>
          </li>
        ))}
        {dueReminders.length > 3 && (
          <li className="px-4 py-2">
            <p className="text-xs text-green-600">
              +{dueReminders.length - 3} more…
            </p>
          </li>
        )}
      </ul>

      {/* Footer */}
      <div className="px-4 py-3 bg-green-100 border-t border-green-200">
        <Link
          href="/accountant/reminders"
          onClick={() => setDismissed(true)}
          className="block w-full text-center text-sm font-medium text-[#0F5132] hover:text-green-900 hover:underline"
        >
          View all reminders →
        </Link>
      </div>
    </div>
  );
}
