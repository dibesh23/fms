import { z } from "zod";

export const createExpenseSchema = z.object({
  expenseDate: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), { message: "Invalid date" }),
  amount: z.number().positive(),
  expenseCategoryId: z.string().uuid(),
  vendorName: z.string().optional(),
  paymentMethod: z.enum([
    "Cash",
    "Bank Transfer",
    "Cheque",
    "eSewa",
    "Khalti",
    "Other",
  ]),
  billNumber: z.string().optional(),
  description: z.string().optional(),
});

export const updateExpenseSchema = createExpenseSchema.partial();
