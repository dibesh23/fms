import { z } from "zod";

export const createReminderSchema = z.object({
  title: z.string().min(1).max(255),
  description: z.string().optional(),
  reminderDate: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), { message: "Invalid date" }),
  reminderTime: z.string().optional(), // "HH:MM" format
  priority: z.enum(["LOW", "MEDIUM", "HIGH"]),
  status: z.enum(["PENDING", "COMPLETED"]).optional(),
  repeat: z.enum(["NONE", "DAILY", "WEEKLY", "MONTHLY", "YEARLY"]).optional(),
});

export const updateReminderSchema = createReminderSchema.partial();
