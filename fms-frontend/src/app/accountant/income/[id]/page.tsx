"use client";

import { useParams, useRouter } from "next/navigation";
import {
  useGetIncomeQuery,
  useUpdateIncomeMutation,
} from "@/store/api/incomeApi";
import { IncomeForm } from "@/components/forms/IncomeForm";
import { AttachmentPanel } from "@/components/common/AttachmentPanel";
import { IncomeFormValues } from "@/types/income.types";
import toast from "react-hot-toast";

export default function EditIncomePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data, isLoading: isFetching } = useGetIncomeQuery(id);
  const [updateIncome, { isLoading: isSaving }] = useUpdateIncomeMutation();

  const handleSubmit = async (formData: IncomeFormValues) => {
    try {
      await updateIncome({ id, data: formData }).unwrap();
      toast.success("Income record updated successfully!");
      router.push("/accountant/income");
    } catch (err) {
      toast.error("Failed to update income record. Please try again.");
    }
  };

  if (isFetching) return <p className="text-sm text-gray-400">Loading...</p>;
  if (!data?.data)
    return (
      <p className="text-sm text-red-600">
        Income record not found. It may have been deleted, or the ID is invalid.
      </p>
    );

  const record = data.data;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Edit Income Record
      </h1>
      <IncomeForm
        defaultValues={{
          transactionDate: record.transactionDate.slice(0, 10),
          amount: Number(record.amount),
          incomeCategoryId: record.incomeCategoryId,
          incomeSource: record.incomeSource ?? "",
          clientName: record.clientName ?? "",
          paymentMethod: record.paymentMethod,
          referenceNumber: record.referenceNumber ?? "",
          invoiceNumber: record.invoiceNumber ?? "",
          description: record.description ?? "",
        }}
        onSubmit={handleSubmit}
        isSubmitting={isSaving}
      />
      <AttachmentPanel
        entityType="income"
        entityId={id}
        attachments={record.attachments ?? []}
      />
    </div>
  );
}
