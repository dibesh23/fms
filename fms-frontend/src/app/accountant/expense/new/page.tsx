"use client";

import { useRouter } from "next/navigation";
import { useCreateExpenseMutation } from "@/store/api/expenseApi";
import { ExpenseForm } from "@/components/forms/ExpenseForm";
import { ExpenseFormValues } from "@/types/expense.types";

export default function NewExpensePage() {
  const router = useRouter();
  const [createExpense, { isLoading }] = useCreateExpenseMutation();

  const handleSubmit = async (data: ExpenseFormValues) => {
    try {
      await createExpense(data).unwrap();
      router.push("/accountant/expense");
    } catch (err) {
      alert(
        "Failed to create expense record. Please check the form and try again.",
      );
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        New Expense Record
      </h1>
      <ExpenseForm onSubmit={handleSubmit} isSubmitting={isLoading} />
    </div>
  );
}
