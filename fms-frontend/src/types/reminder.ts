export type ReminderPriority = "LOW" | "MEDIUM" | "HIGH";
export type ReminderStatus = "PENDING" | "COMPLETED";

export interface Reminder {
  id: string;
  title: string;
  reminderDate: string; // ISO date string, e.g. "2025-07-18"
  priority: ReminderPriority;
  status: ReminderStatus;
}
