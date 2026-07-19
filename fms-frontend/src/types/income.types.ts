import { Attachment } from "@/store/api/attachmentApi";

export type PaymentMethod =
  | "Cash"
  | "Bank Transfer"
  | "Cheque"
  | "eSewa"
  | "Khalti"
  | "Other";

export interface Income {
  id: string;
  transactionDate: string;
  amount: string;
  incomeCategoryId: string;
  category?: { id: string; name: string };
  incomeSource?: string | null;
  clientName?: string | null;
  paymentMethod: PaymentMethod;
  referenceNumber?: string | null;
  invoiceNumber?: string | null;
  description?: string | null;
  createdAt: string;
  attachments?: Attachment[];
}

export interface IncomeFormValues {
  transactionDate: string;
  amount: number;
  incomeCategoryId: string;
  incomeSource?: string;
  clientName?: string;
  paymentMethod: PaymentMethod;
  referenceNumber?: string;
  invoiceNumber?: string;
  description?: string;
}
