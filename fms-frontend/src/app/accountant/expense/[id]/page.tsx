"use client";

import { useParams, useRouter } from "next/navigation";
import {
  useGetExpenseQuery,
  useUpdateExpenseMutation,
} from "@/store/api/expenseApi";
import { ExpenseForm } from "@/components/forms/ExpenseForm";
import { AttachmentPanel } from "@/components/common/AttachmentPanel";
import { ExpenseFormValues } from "@/types/expense.types";
import toast from "react-hot-toast";

export default function EditExpensePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data, isLoading: isFetching } = useGetExpenseQuery(id);
  const [updateExpense, { isLoading: isSaving }] = useUpdateExpenseMutation();

  const handleSubmit = async (formData: ExpenseFormValues) => {
    try {
      await updateExpense({ id, data: formData }).unwrap();
      toast.success("Expense record updated successfully!");
      router.push("/accountant/expense");
    } catch (err) {
      toast.error("Failed to update expense record. Please try again.");
    }
  };

  if (isFetching) return <p className="text-sm text-gray-400">Loading...</p>;
  if (!data?.data)
    return <p className="text-sm text-red-600">Expense record not found.</p>;

  const record = data.data;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Edit Expense Record
      </h1>
      <ExpenseForm
        defaultValues={{
          expenseDate: record.expenseDate.slice(0, 10),
          amount: Number(record.amount),
          expenseCategoryId: record.expenseCategoryId,
          vendorName: record.vendorName ?? "",
          paymentMethod: record.paymentMethod,
          billNumber: record.billNumber ?? "",
          description: record.description ?? "",
        }}
        onSubmit={handleSubmit}
        isSubmitting={isSaving}
      />
      <AttachmentPanel
        entityType="expense"
        entityId={id}
        attachments={record.attachments ?? []}
      />
    </div>
  );
}
