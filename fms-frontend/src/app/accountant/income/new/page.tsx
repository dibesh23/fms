"use client";

import { useRouter } from "next/navigation";
import { useCreateIncomeMutation } from "@/store/api/incomeApi";
import { IncomeForm } from "@/components/forms/IncomeForm";
import { IncomeFormValues } from "@/types/income.types";

export default function NewIncomePage() {
  const router = useRouter();
  const [createIncome, { isLoading }] = useCreateIncomeMutation();

  const handleSubmit = async (data: IncomeFormValues) => {
    try {
      await createIncome(data).unwrap();
      router.push("/accountant/income");
    } catch (err) {
      alert(
        "Failed to create income record. Please check the form and try again.",
      );
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        New Income Record
      </h1>
      <IncomeForm onSubmit={handleSubmit} isSubmitting={isLoading} />
    </div>
  );
}
