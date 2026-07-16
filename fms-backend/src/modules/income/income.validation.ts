import { z } from "zod";

export const createIncomeSchema = z.object({
  transactionDate: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), { message: "Invalid date" }),
  amount: z.number().positive(),
  incomeCategoryId: z.string().uuid(),
  incomeSource: z.string().optional(),
  clientName: z.string().optional(),
  paymentMethod: z.enum([
    "Cash",
    "Bank Transfer",
    "Cheque",
    "eSewa",
    "Khalti",
    "Other",
  ]),
  referenceNumber: z.string().optional(),
  invoiceNumber: z.string().optional(),
  description: z.string().optional(),
});

export const updateIncomeSchema = createIncomeSchema.partial();

export const listIncomeQuerySchema = z.object({
  page: z.string().optional(),
  limit: z.string().optional(),
  from: z.string().optional(),
  to: z.string().optional(),
  category_id: z.string().uuid().optional(),
  payment_method: z.string().optional(),
  amount_min: z.string().optional(),
  amount_max: z.string().optional(),
  client_name: z.string().optional(),
  search: z.string().optional(),
});
