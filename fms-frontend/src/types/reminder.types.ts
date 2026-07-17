export interface Reminder {
  id: string;
  title: string;
  description?: string | null;
  reminderDate: string;
  reminderTime?: string | null;
  priority: "LOW" | "MEDIUM" | "HIGH";
  status: "PENDING" | "COMPLETED";
  repeat: string;
  createdAt: string;
}

export interface ReminderFormValues {
  title: string;
  description?: string;
  reminderDate: string;
  priority: "LOW" | "MEDIUM" | "HIGH";
  repeat?: string;
}
