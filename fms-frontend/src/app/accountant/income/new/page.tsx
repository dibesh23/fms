"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import { useCreateIncomeMutation } from "@/store/api/incomeApi";
import { useUploadAttachmentMutation } from "@/store/api/attachmentApi";
import { IncomeForm } from "@/components/forms/IncomeForm";
import { IncomeFormValues } from "@/types/income.types";
import toast from "react-hot-toast";

export default function NewIncomePage() {
  const router = useRouter();
  const [createIncome, { isLoading }] = useCreateIncomeMutation();
  const [uploadAttachment] = useUploadAttachmentMutation();
  const pendingFiles = useRef<File[]>([]);

  const handleSubmit = async (data: IncomeFormValues) => {
    let createdId: string;
    try {
      const result = await createIncome(data).unwrap();
      createdId = result.data.id;
    } catch {
      toast.error("Failed to create income record. Please try again.");
      return;
    }

    // Upload any staged files now that we have the entity ID
    const files = pendingFiles.current;
    if (files.length > 0) {
      const uploads = files.map((file) => {
        const fd = new FormData();
        fd.append("file", file);
        fd.append("entityType", "income");
        fd.append("entityId", createdId);
        return uploadAttachment(fd).unwrap();
      });

      const results = await Promise.allSettled(uploads);
      const failed = results.filter((r) => r.status === "rejected").length;

      if (failed === 0) {
        toast.success(
          `Income record created with ${files.length} attachment${files.length > 1 ? "s" : ""}!`,
        );
      } else {
        toast.success("Income record created!");
        toast.error(
          `${failed} attachment${failed > 1 ? "s" : ""} failed to upload.`,
        );
      }
    } else {
      toast.success("Income record created successfully!");
    }

    router.push("/accountant/income");
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        New Income Record
      </h1>
      <IncomeForm
        onSubmit={handleSubmit}
        isSubmitting={isLoading}
        onFilesSelected={(files) => {
          pendingFiles.current = files;
        }}
      />
    </div>
  );
}
