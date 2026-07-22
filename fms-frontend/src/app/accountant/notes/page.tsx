"use client";

import { useState } from "react";
import {
  useListNotesQuery,
  useCreateNoteMutation,
  useDeleteNoteMutation,
  useTogglePinMutation,
  useToggleArchiveMutation,
} from "@/store/api/notesApi";
import { NoteForm } from "@/components/forms/NoteForm";
import { NoteFormValues } from "@/types/notes.types";
import toast from "react-hot-toast";

const colorMap: Record<string, string> = {
  yellow: "bg-yellow-50 border-yellow-200",
  green: "bg-green-50 border-green-200",
  red: "bg-red-50 border-red-200",
  blue: "bg-blue-50 border-blue-200",
};

export default function NotesPage() {
  const [showArchived, setShowArchived] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const { data, isLoading } = useListNotesQuery({
    is_archived: showArchived ? "true" : "false",
  });
  const [createNote, { isLoading: isCreating }] = useCreateNoteMutation();
  const [deleteNote] = useDeleteNoteMutation();
  const [togglePin] = useTogglePinMutation();
  const [toggleArchive] = useToggleArchiveMutation();

  const handleCreate = async (formData: NoteFormValues) => {
    try {
      await createNote(formData).unwrap();
      setShowForm(false);
      toast.success("Note created successfully!");
    } catch (err) {
      toast.error("Failed to save note. Please try again.");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this note?")) return;
    try {
      await deleteNote(id).unwrap();
      toast.success("Note deleted.");
    } catch {
      toast.error("Failed to delete note.");
    }
  };

  const handleTogglePin = async (id: string, isPinned: boolean) => {
    try {
      await togglePin({ id, isPinned }).unwrap();
      toast.success(isPinned ? "Note pinned." : "Note unpinned.");
    } catch {
      toast.error("Failed to update note.");
    }
  };

  const handleToggleArchive = async (id: string, isArchived: boolean) => {
    try {
      await toggleArchive({ id, isArchived }).unwrap();
      toast.success(isArchived ? "Note archived." : "Note unarchived.");
    } catch {
      toast.error("Failed to update note.");
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Notes</h1>
          <p className="text-sm text-gray-500 mt-1">
            Personal and office notes
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowArchived(!showArchived)}
            className="text-sm px-3 py-2 rounded-md border border-gray-300 hover:bg-gray-50"
          >
            {showArchived ? "Show Active" : "Show Archived"}
          </button>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-[#0F5132] text-white rounded-md px-4 py-2 text-sm font-medium hover:bg-[#0c3f27]"
          >
            + New Note
          </button>
        </div>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg border border-gray-200 p-5 mb-6 max-w-xl">
          <NoteForm
            onSubmit={handleCreate}
            onCancel={() => setShowForm(false)}
            isSubmitting={isCreating}
          />
        </div>
      )}

      {isLoading ? (
        <p className="text-sm text-gray-400">Loading...</p>
      ) : data?.data.length === 0 ? (
        <p className="text-sm text-gray-400">No notes here.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {data?.data.map((note) => (
            <div
              key={note.id}
              className={`rounded-lg border p-4 ${note.colorLabel ? colorMap[note.colorLabel] : "bg-white border-gray-200"}`}
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-medium text-gray-800 text-sm">
                  {note.title}
                </h3>
                {note.isPinned && (
                  <span className="text-xs text-[#0F5132]">📌</span>
                )}
              </div>
              <p className="text-sm text-gray-600 whitespace-pre-wrap mb-3">
                {note.description}
              </p>
              <div className="flex gap-3 text-xs">
                <button
                  onClick={() => handleTogglePin(note.id, !note.isPinned)}
                  className="text-gray-500 hover:text-[#0F5132]"
                >
                  {note.isPinned ? "Unpin" : "Pin"}
                </button>
                <button
                  onClick={() => handleToggleArchive(note.id, !note.isArchived)}
                  className="text-gray-500 hover:text-[#0F5132]"
                >
                  {note.isArchived ? "Unarchive" : "Archive"}
                </button>
                <button
                  onClick={() => handleDelete(note.id)}
                  className="text-red-600 hover:underline"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
