"use client";

import { useState } from "react";
import Link from "next/link";
import { useListRemindersQuery } from "@/store/api/reminderApi";
import { formatDate } from "@/utils/formatDate";

const priorityDot: Record<string, string> = {
  HIGH: "bg-red-500",
  MEDIUM: "bg-orange-400",
  LOW: "bg-gray-400",
};

export function ReminderNotification() {
  const [dismissed, setDismissed] = useState(false);

  // Only fetch pending reminders that are due today or overdue
  const { data } = useListRemindersQuery({ status: "PENDING" });

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dueReminders = (data?.data ?? []).filter((r) => {
    const d = new Date(r.reminderDate);
    d.setHours(0, 0, 0, 0);
    return d <= today;
  });

  if (dismissed || dueReminders.length === 0) return null;

  return (
    <div
      role="alert"
      aria-live="polite"
      className="fixed top-4 right-4 z-50 w-80 rounded-xl border border-red-200 bg-red-50 shadow-lg overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-red-100 border-b border-red-200">
        <div className="flex items-center gap-2">
          <span className="text-red-500 text-base" aria-hidden="true">
            🔔
          </span>
          <span className="text-sm font-semibold text-red-800">
            {dueReminders.length} Reminder
            {dueReminders.length > 1 ? "s" : ""} Due
          </span>
        </div>
        <button
          onClick={() => setDismissed(true)}
          aria-label="Dismiss reminders"
          className="text-red-400 hover:text-red-600 text-lg leading-none"
        >
          ×
        </button>
      </div>

      {/* Reminder list — max 3 shown */}
      <ul className="divide-y divide-red-100 max-h-48 overflow-y-auto">
        {dueReminders.slice(0, 3).map((r) => (
          <li key={r.id} className="flex items-start gap-3 px-4 py-3">
            <span
              className={`mt-1.5 h-2 w-2 rounded-full shrink-0 ${priorityDot[r.priority]}`}
              aria-label={`${r.priority.toLowerCase()} priority`}
            />
            <div className="min-w-0">
              <p className="text-sm font-medium text-red-900 truncate">
                {r.title}
              </p>
              <p className="text-xs text-red-500 mt-0.5">
                {formatDate(r.reminderDate)}
              </p>
            </div>
          </li>
        ))}
        {dueReminders.length > 3 && (
          <li className="px-4 py-2">
            <p className="text-xs text-red-500">
              +{dueReminders.length - 3} more…
            </p>
          </li>
        )}
      </ul>

      {/* Footer */}
      <div className="px-4 py-3 bg-red-100 border-t border-red-200">
        <Link
          href="/accountant/reminders"
          onClick={() => setDismissed(true)}
          className="block w-full text-center text-sm font-medium text-red-700 hover:text-red-900 hover:underline"
        >
          View all reminders →
        </Link>
      </div>
    </div>
  );
}
