"use client";

import { useGetUpcomingRemindersQuery } from "@/store/api/dashboardApi";
import { formatDate } from "@/utils/formatDate";

const priorityColors: Record<string, string> = {
  HIGH: "bg-red-100 text-red-700",
  MEDIUM: "bg-yellow-100 text-yellow-700",
  LOW: "bg-gray-100 text-gray-600",
};

export function UpcomingReminders() {
  const { data, isLoading } = useGetUpcomingRemindersQuery();

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5">
      <h3 className="text-sm font-semibold text-gray-800 mb-4">
        Upcoming Reminders
      </h3>

      {isLoading ? (
        <p className="text-sm text-gray-400">Loading...</p>
      ) : data?.data.length === 0 ? (
        <p className="text-sm text-gray-400">
          No reminders due in the next 7 days.
        </p>
      ) : (
        <div className="space-y-2">
          {data?.data.map((r) => (
            <div
              key={r.id}
              className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0"
            >
              <div>
                <p className="text-sm font-medium text-gray-800">{r.title}</p>
                <p className="text-xs text-gray-500">
                  {formatDate(r.reminderDate)}
                </p>
              </div>
              <span
                className={`text-xs px-2 py-0.5 rounded-full ${priorityColors[r.priority]}`}
              >
                {r.priority}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
