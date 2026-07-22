"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ReminderFormValues } from "@/types/reminder.types";
import { FilePickerField } from "@/components/common/FilePickerField";

const schema = z.object({
  title: z.string().min(1, "Title is required").max(255),
  description: z.string().optional(),
  reminderDate: z.string().min(1, "Date is required"),
  priority: z.enum(["LOW", "MEDIUM", "HIGH"]),
  repeat: z.string().optional(),
});

interface Props {
  onSubmit: (data: ReminderFormValues) => void;
  onCancel: () => void;
  isSubmitting: boolean;
  /** Present only on create — omit to hide file picker */
  onFilesSelected?: (files: File[]) => void;
}

export function ReminderForm({
  onSubmit,
  onCancel,
  isSubmitting,
  onFilesSelected,
}: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ReminderFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      priority: "MEDIUM",
      repeat: "NONE",
      reminderDate: new Date().toISOString().slice(0, 10),
    },
  });

  const inputClass =
    "w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F5132]";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className={labelClass}>Title *</label>
        <input type="text" {...register("title")} className={inputClass} />
        {errors.title && (
          <p className="text-xs text-red-600 mt-1">{errors.title.message}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Reminder Date *</label>
          <input
            type="date"
            {...register("reminderDate")}
            className={inputClass}
          />
          {errors.reminderDate && (
            <p className="text-xs text-red-600 mt-1">
              {errors.reminderDate.message}
            </p>
          )}
        </div>
        <div>
          <label className={labelClass}>Priority *</label>
          <select {...register("priority")} className={inputClass}>
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass}>Repeat</label>
        <select {...register("repeat")} className={inputClass}>
          <option value="NONE">None</option>
          <option value="DAILY">Daily</option>
          <option value="WEEKLY">Weekly</option>
          <option value="MONTHLY">Monthly</option>
          <option value="YEARLY">Yearly</option>
        </select>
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

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-[#0F5132] text-white rounded-md px-4 py-2 text-sm font-medium hover:bg-[#0c3f27] disabled:opacity-50"
        >
          {isSubmitting ? "Saving..." : "Save Reminder"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="text-gray-600 text-sm px-4 py-2 hover:bg-gray-100 rounded-md"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
