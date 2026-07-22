"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useGetExpenseCategoriesQuery } from "@/store/api/categoryApi";
import { ExpenseFormValues } from "@/types/expense.types";
import { FilePickerField } from "@/components/common/FilePickerField";

const schema = z.object({
  expenseDate: z.string().min(1, "Date is required"),
  amount: z.coerce.number().positive("Amount must be greater than 0"),
  expenseCategoryId: z.string().min(1, "Category is required"),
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

interface Props {
  defaultValues?: Partial<ExpenseFormValues>;
  onSubmit: (data: ExpenseFormValues) => void;
  isSubmitting: boolean;
  /** Present only on create pages — omit on edit pages */
  onFilesSelected?: (files: File[]) => void;
}

export function ExpenseForm({
  defaultValues,
  onSubmit,
  isSubmitting,
  onFilesSelected,
}: Props) {
  const { data: categoriesData } = useGetExpenseCategoriesQuery();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ExpenseFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      expenseDate: new Date().toISOString().slice(0, 10),
      paymentMethod: "Cash",
      ...defaultValues,
    },
  });

  const inputClass =
    "w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F5132]";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-xl">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Expense Date *</label>
          <input
            type="date"
            {...register("expenseDate")}
            className={inputClass}
          />
          {errors.expenseDate && (
            <p className="text-xs text-red-600 mt-1">
              {errors.expenseDate.message}
            </p>
          )}
        </div>
        <div>
          <label className={labelClass}>Amount (NPR) *</label>
          <input
            type="number"
            step="0.01"
            {...register("amount")}
            className={inputClass}
          />
          {errors.amount && (
            <p className="text-xs text-red-600 mt-1">{errors.amount.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className={labelClass}>Category *</label>
        <select {...register("expenseCategoryId")} className={inputClass}>
          <option value="">Select category</option>
          {categoriesData?.data.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
        {errors.expenseCategoryId && (
          <p className="text-xs text-red-600 mt-1">
            {errors.expenseCategoryId.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Vendor Name</label>
          <input
            type="text"
            {...register("vendorName")}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Payment Method *</label>
          <select {...register("paymentMethod")} className={inputClass}>
            {[
              "Cash",
              "Bank Transfer",
              "Cheque",
              "eSewa",
              "Khalti",
              "Other",
            ].map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass}>Bill Number</label>
        <input type="text" {...register("billNumber")} className={inputClass} />
      </div>

      <div>
        <label className={labelClass}>Description</label>
        <textarea
          {...register("description")}
          rows={3}
          className={inputClass}
        />
      </div>

      {onFilesSelected && (
        <div>
          <label className={labelClass}>Attachments</label>
          <FilePickerField onChange={onFilesSelected} />
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-[#0F5132] text-white rounded-md px-5 py-2 text-sm font-medium hover:bg-[#0c3f27] disabled:opacity-50"
      >
        {isSubmitting ? "Saving..." : "Save Expense Record"}
      </button>
    </form>
  );
}
