"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/Card";
import { getUpcomingReminders } from "@/mocks/reminders";
import { Reminder } from "@/types/reminder";

export function UpcomingReminders() {
  const [data, setData] = useState<Reminder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    getUpcomingReminders()
      .then((result) => {
        if (!cancelled) {
          setData(result);
          setLoading(false);
        }
      })
      .catch(console.error)
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <Card>
      <h2 className="text-lg font-semibold text-text-dark mb-4">
        Upcoming Reminders
      </h2>

      {loading ? (
        Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="animate-pulse bg-gray-200 rounded h-8 mb-2" />
        ))
      ) : data.length === 0 ? (
        <p className="text-text-muted text-sm">No upcoming reminders.</p>
      ) : (
        <div>
          {data.map((r) => {
            const formattedDate = new Date(r.reminderDate).toLocaleDateString(
              "en-GB",
              { day: "numeric", month: "short", year: "numeric" },
            );

            const priorityDot =
              r.priority === "HIGH" ? (
                <span className="w-3 h-3 rounded-full bg-danger shrink-0" />
              ) : r.priority === "MEDIUM" ? (
                <span className="w-3 h-3 rounded-full bg-amber-400 shrink-0" />
              ) : (
                <span className="w-3 h-3 rounded-full bg-gray-400 shrink-0" />
              );

            return (
              <div key={r.id} className="flex items-center gap-3 py-2 border-b">
                {priorityDot}
                <span className="flex-1 text-sm text-text-dark">{r.title}</span>
                <span className="text-sm text-text-muted">{formattedDate}</span>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}
