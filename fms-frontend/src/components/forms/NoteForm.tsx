"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { NoteFormValues } from "@/types/notes.types";

const schema = z.object({
  title: z.string().min(1, "Title is required").max(255),
  description: z.string().min(1, "Description is required"),
  colorLabel: z.string().optional(),
});

interface Props {
  defaultValues?: Partial<NoteFormValues>;
  onSubmit: (data: NoteFormValues) => void;
  onCancel: () => void;
  isSubmitting: boolean;
}

const colors = [
  { value: "", label: "None" },
  { value: "yellow", label: "Yellow" },
  { value: "green", label: "Green" },
  { value: "red", label: "Red" },
  { value: "blue", label: "Blue" },
];

export function NoteForm({
  defaultValues,
  onSubmit,
  onCancel,
  isSubmitting,
}: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<NoteFormValues>({
    resolver: zodResolver(schema),
    defaultValues,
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
      <div>
        <label className={labelClass}>Description *</label>
        <textarea
          {...register("description")}
          rows={4}
          className={inputClass}
        />
        {errors.description && (
          <p className="text-xs text-red-600 mt-1">
            {errors.description.message}
          </p>
        )}
      </div>
      <div>
        <label className={labelClass}>Color Label</label>
        <select {...register("colorLabel")} className={inputClass}>
          {colors.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
      </div>
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-[#0F5132] text-white rounded-md px-4 py-2 text-sm font-medium hover:bg-[#0c3f27] disabled:opacity-50"
        >
          {isSubmitting ? "Saving..." : "Save Note"}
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
