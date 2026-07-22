"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import { useCreateExpenseMutation } from "@/store/api/expenseApi";
import { useUploadAttachmentMutation } from "@/store/api/attachmentApi";
import { ExpenseForm } from "@/components/forms/ExpenseForm";
import { ExpenseFormValues } from "@/types/expense.types";
import toast from "react-hot-toast";

export default function NewExpensePage() {
  const router = useRouter();
  const [createExpense, { isLoading }] = useCreateExpenseMutation();
  const [uploadAttachment] = useUploadAttachmentMutation();
  const pendingFiles = useRef<File[]>([]);

  const handleSubmit = async (data: ExpenseFormValues) => {
    let createdId: string;
    try {
      const result = await createExpense(data).unwrap();
      createdId = result.data.id;
    } catch {
      toast.error("Failed to create expense record. Please try again.");
      return;
    }

    // Upload any staged files now that we have the entity ID
    const files = pendingFiles.current;
    if (files.length > 0) {
      const uploads = files.map((file) => {
        const fd = new FormData();
        fd.append("file", file);
        fd.append("entityType", "expense");
        fd.append("entityId", createdId);
        return uploadAttachment(fd).unwrap();
      });

      const results = await Promise.allSettled(uploads);
      const failed = results.filter((r) => r.status === "rejected").length;

      if (failed === 0) {
        toast.success(
          `Expense record created with ${files.length} attachment${files.length > 1 ? "s" : ""}!`,
        );
      } else {
        toast.success("Expense record created!");
        toast.error(
          `${failed} attachment${failed > 1 ? "s" : ""} failed to upload.`,
        );
      }
    } else {
      toast.success("Expense record created successfully!");
    }

    router.push("/accountant/expense");
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        New Expense Record
      </h1>
      <ExpenseForm
        onSubmit={handleSubmit}
        isSubmitting={isLoading}
        onFilesSelected={(files) => {
          pendingFiles.current = files;
        }}
      />
    </div>
  );
}
