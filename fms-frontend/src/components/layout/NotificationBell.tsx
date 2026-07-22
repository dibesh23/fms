"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useGetUpcomingRemindersQuery } from "@/store/api/dashboardApi";
import { formatDate } from "@/utils/formatDate";

const priorityColors: Record<string, string> = {
  HIGH: "bg-red-100 text-red-700",
  MEDIUM: "bg-yellow-100 text-yellow-700",
  LOW: "bg-gray-100 text-gray-600",
};

export function NotificationBell() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { data, isLoading } = useGetUpcomingRemindersQuery(undefined, {
    pollingInterval: 60000, // refresh every 60s, like a real notification feed
  });

  const reminders = data?.data ?? [];
  const count = reminders.length;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-full hover:bg-gray-100"
        aria-label="Notifications"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#374151"
          strokeWidth="2"
        >
          <path
            d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13.73 21a2 2 0 0 1-3.46 0"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {count > 0 && (
          <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-semibold rounded-full h-4 w-4 flex items-center justify-center">
            {count > 9 ? "9+" : count}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg border border-gray-200 shadow-lg z-50">
          <div className="px-4 py-3 border-b border-gray-100">
            <h3 className="text-sm font-semibold text-gray-800">
              Notifications
            </h3>
            <p className="text-xs text-gray-500">
              Reminders due in the next 7 days
            </p>
          </div>

          <div className="max-h-80 overflow-y-auto">
            {isLoading ? (
              <p className="text-sm text-gray-400 px-4 py-6 text-center">
                Loading...
              </p>
            ) : reminders.length === 0 ? (
              <p className="text-sm text-gray-400 px-4 py-6 text-center">
                You're all caught up.
              </p>
            ) : (
              reminders.map((r) => (
                <div
                  key={r.id}
                  className="px-4 py-3 border-b border-gray-50 last:border-0 hover:bg-gray-50"
                >
                  <div className="flex items-start justify-between">
                    <p className="text-sm font-medium text-gray-800">
                      {r.title}
                    </p>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full shrink-0 ml-2 ${priorityColors[r.priority]}`}
                    >
                      {r.priority}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Due {formatDate(r.reminderDate)}
                  </p>
                </div>
              ))
            )}
          </div>

          <Link
            href="/accountant/reminders"
            onClick={() => setIsOpen(false)}
            className="block text-center text-sm text-[#0F5132] font-medium py-2.5 border-t border-gray-100 hover:bg-gray-50"
          >
            View all reminders
          </Link>
        </div>
      )}
    </div>
  );
}
