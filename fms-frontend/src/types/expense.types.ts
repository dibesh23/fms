export type PaymentMethod =
  | "Cash"
  | "Bank Transfer"
  | "Cheque"
  | "eSewa"
  | "Khalti"
  | "Other";

export interface Expense {
  id: string;
  expenseDate: string;
  amount: string;
  expenseCategoryId: string;
  category?: { id: string; name: string };
  vendorName?: string | null;
  paymentMethod: PaymentMethod;
  billNumber?: string | null;
  description?: string | null;
  createdAt: string;
}

export interface ExpenseFormValues {
  expenseDate: string;
  amount: number;
  expenseCategoryId: string;
  vendorName?: string;
  paymentMethod: PaymentMethod;
  billNumber?: string;
  description?: string;
}
