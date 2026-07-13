import { Reminder } from "@/types/reminder";

const today = new Date();

const addDays = (d: Date, n: number): string => {
  const r = new Date(d);
  r.setDate(r.getDate() + n);
  return r.toISOString().split("T")[0];
};

export const SEEDED_REMINDERS: Reminder[] = [
  {
    id: "rem-001",
    title: "Submit monthly tax filing",
    reminderDate: addDays(today, 1),
    priority: "HIGH",
    status: "PENDING",
  },
  {
    id: "rem-002",
    title: "Review payroll for this month",
    reminderDate: addDays(today, 3),
    priority: "HIGH",
    status: "PENDING",
  },
  {
    id: "rem-003",
    title: "Renew software license subscription",
    reminderDate: addDays(today, 5),
    priority: "MEDIUM",
    status: "PENDING",
  },
  {
    id: "rem-004",
    title: "Pay utility bills",
    reminderDate: addDays(today, 6),
    priority: "LOW",
    status: "PENDING",
  },
  {
    id: "rem-005",
    title: "Annual audit preparation",
    reminderDate: addDays(today, 30),
    priority: "MEDIUM",
    status: "PENDING",
  },
  {
    id: "rem-006",
    title: "Q2 financial report submitted",
    reminderDate: addDays(today, -5),
    priority: "LOW",
    status: "COMPLETED",
  },
];

const delay = () =>
  new Promise<void>((r) => setTimeout(r, 200 + Math.random() * 200));

const PRIORITY_RANK: Record<Reminder["priority"], number> = {
  HIGH: 3,
  MEDIUM: 2,
  LOW: 1,
};

const sevenDaysFromNow = (): string => addDays(today, 7);

export async function getUpcomingReminders(): Promise<Reminder[]> {
  await delay();

  const todayStr = today.toISOString().split("T")[0];
  const limitStr = sevenDaysFromNow();

  return SEEDED_REMINDERS.filter(
    (r) =>
      r.status === "PENDING" &&
      r.reminderDate >= todayStr &&
      r.reminderDate <= limitStr,
  ).sort((a, b) => {
    if (a.reminderDate !== b.reminderDate) {
      return a.reminderDate < b.reminderDate ? -1 : 1;
    }
    return PRIORITY_RANK[b.priority] - PRIORITY_RANK[a.priority];
  });
}
