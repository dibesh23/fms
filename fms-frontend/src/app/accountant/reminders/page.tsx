"use client";

import { useRef, useState } from "react";
import {
  useListRemindersQuery,
  useCreateReminderMutation,
  useDeleteReminderMutation,
  useCompleteReminderMutation,
} from "@/store/api/reminderApi";
import { useUploadAttachmentMutation } from "@/store/api/attachmentApi";
import { ReminderForm } from "@/components/forms/ReminderForm";
import { ReminderFormValues } from "@/types/reminder.types";
import { formatDate } from "@/utils/formatDate";
import toast from "react-hot-toast";

const priorityColors: Record<string, string> = {
  HIGH: "bg-red-100 text-red-700",
  MEDIUM: "bg-yellow-100 text-yellow-700",
  LOW: "bg-gray-100 text-gray-600",
};

export default function RemindersPage() {
  const [showForm, setShowForm] = useState(false);
  const [statusFilter, setStatusFilter] = useState("PENDING");
  const { data, isLoading, refetch } = useListRemindersQuery({
    status: statusFilter,
  });
  const [createReminder, { isLoading: isCreating }] =
    useCreateReminderMutation();
  const [uploadAttachment] = useUploadAttachmentMutation();
  const [deleteReminder] = useDeleteReminderMutation();
  const [completeReminder] = useCompleteReminderMutation();
  const pendingFiles = useRef<File[]>([]);

  const handleCreate = async (formData: ReminderFormValues) => {
    let createdId: string;
    try {
      const result = await createReminder(formData).unwrap();
      createdId = result.data.id;
    } catch {
      toast.error("Failed to save reminder. Please try again.");
      return;
    }

    const files = pendingFiles.current;
    if (files.length > 0) {
      const uploads = files.map((file) => {
        const fd = new FormData();
        fd.append("file", file);
        fd.append("entityType", "reminder");
        fd.append("entityId", createdId);
        return uploadAttachment(fd).unwrap();
      });

      const results = await Promise.allSettled(uploads);
      const failed = results.filter((r) => r.status === "rejected").length;

      if (failed === 0) {
        toast.success(
          `Reminder created with ${files.length} attachment${files.length > 1 ? "s" : ""}!`,
        );
      } else {
        toast.success("Reminder created!");
        toast.error(
          `${failed} attachment${failed > 1 ? "s" : ""} failed to upload.`,
        );
      }
    } else {
      toast.success("Reminder created successfully!");
    }

    pendingFiles.current = [];
    setShowForm(false);
    refetch();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this reminder?")) return;
    try {
      await deleteReminder(id).unwrap();
      toast.success("Reminder deleted!");
    } catch {
      toast.error("Failed to delete reminder.");
    }
  };

  const handleComplete = async (id: string) => {
    try {
      await completeReminder(id).unwrap();
      toast.success("Reminder marked as complete!");
    } catch {
      toast.error("Failed to update reminder.");
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Reminders</h1>
          <p className="text-sm text-gray-500 mt-1">
            Upcoming financial obligations
          </p>
        </div>
        <div className="flex gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="text-sm border border-gray-300 rounded-md px-3 py-2"
          >
            <option value="PENDING">Pending</option>
            <option value="COMPLETED">Completed</option>
          </select>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-[#0F5132] text-white rounded-md px-4 py-2 text-sm font-medium hover:bg-[#0c3f27]"
          >
            + New Reminder
          </button>
        </div>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg border border-gray-200 p-5 mb-6 max-w-xl">
          <ReminderForm
            onSubmit={handleCreate}
            onCancel={() => {
              setShowForm(false);
              pendingFiles.current = [];
            }}
            isSubmitting={isCreating}
            onFilesSelected={(files) => {
              pendingFiles.current = files;
            }}
          />
        </div>
      )}

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        {isLoading ? (
          <p className="p-6 text-sm text-gray-400">Loading...</p>
        ) : data?.data.length === 0 ? (
          <p className="p-6 text-sm text-gray-400">No reminders here.</p>
        ) : (
          <div className="divide-y divide-gray-100">
            {data?.data.map((r) => (
              <div
                key={r.id}
                className="flex items-center justify-between px-4 py-3"
              >
                <div>
                  <p className="text-sm font-medium text-gray-800">{r.title}</p>
                  <p className="text-xs text-gray-500">
                    {formatDate(r.reminderDate)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${priorityColors[r.priority]}`}
                  >
                    {r.priority}
                  </span>
                  {r.status === "PENDING" && (
                    <button
                      onClick={() => handleComplete(r.id)}
                      className="text-xs text-[#0F5132] hover:underline"
                    >
                      Mark Complete
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(r.id)}
                    className="text-xs text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
