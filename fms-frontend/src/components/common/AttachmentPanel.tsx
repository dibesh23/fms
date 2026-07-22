"use client";

import { useRef, useState } from "react";
import {
  useUploadAttachmentMutation,
  useDeleteAttachmentMutation,
  Attachment,
} from "@/store/api/attachmentApi";
import { axiosInstance } from "@/lib/axios";
import toast from "react-hot-toast";

interface Props {
  entityType: "income" | "expense" | "reminder";
  entityId: string;
  attachments: Attachment[];
}

function formatBytes(bytes: string | number): string {
  const n = typeof bytes === "string" ? parseInt(bytes, 10) : bytes;
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}

function fileIcon(mimeType: string): string {
  if (mimeType.startsWith("image/")) return "🖼️";
  if (mimeType === "application/pdf") return "📄";
  if (mimeType.includes("spreadsheet") || mimeType.includes("excel"))
    return "📊";
  if (mimeType.includes("word")) return "📝";
  return "📎";
}

export function AttachmentPanel({ entityType, entityId, attachments }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadAttachment, { isLoading: isUploading }] =
    useUploadAttachmentMutation();
  const [deleteAttachment] = useDeleteAttachmentMutation();
  const [dragOver, setDragOver] = useState(false);

  // Track IDs soft-deleted in this session so they disappear immediately
  // without waiting for a page refetch.
  const [deletedIds, setDeletedIds] = useState<Set<string>>(new Set());

  // Track newly uploaded attachments in this session (optimistic additions).
  const [uploaded, setUploaded] = useState<Attachment[]>([]);

  // Merge: server list (minus anything deleted this session) + new uploads
  const serverIds = new Set(attachments.map((a) => a.id));
  const extraUploads = uploaded.filter((a) => !serverIds.has(a.id));
  const visible = [
    ...attachments.filter((a) => !deletedIds.has(a.id)),
    ...extraUploads.filter((a) => !deletedIds.has(a.id)),
  ];

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    for (const file of Array.from(files)) {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("entityType", entityType);
      formData.append("entityId", entityId);
      try {
        const result = await uploadAttachment(formData).unwrap();
        setUploaded((prev) => [...prev, result.data]);
        toast.success(`"${file.name}" uploaded successfully!`);
      } catch {
        toast.error(
          `Failed to upload "${file.name}". Check file size or type.`,
        );
      }
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleDelete = async (id: string, fileName: string) => {
    if (!confirm(`Delete attachment "${fileName}"?`)) return;
    try {
      await deleteAttachment(id).unwrap();
      setDeletedIds((prev) => new Set(prev).add(id));
      toast.success("Attachment deleted.");
    } catch {
      toast.error("Failed to delete attachment.");
    }
  };

  const handleDownload = async (id: string, fileName: string) => {
    try {
      const response = await axiosInstance.get(`/attachments/${id}/download`, {
        responseType: "blob",
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", fileName);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch {
      toast.error("Failed to download file.");
    }
  };

  return (
    <div className="mt-8 max-w-xl">
      <h3 className="text-sm font-semibold text-gray-700 mb-3">Attachments</h3>

      {/* Drop zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-lg px-4 py-6 text-center cursor-pointer transition-colors ${
          dragOver
            ? "border-[#0F5132] bg-green-50"
            : "border-gray-300 hover:border-[#0F5132] hover:bg-gray-50"
        }`}
      >
        <p className="text-sm text-gray-500">
          {isUploading
            ? "Uploading…"
            : "Drag & drop files here, or click to browse"}
        </p>
        <p className="text-xs text-gray-400 mt-1">Max 10 MB per file</p>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>

      {/* File list */}
      {visible.length > 0 && (
        <ul className="mt-3 divide-y divide-gray-100 rounded-lg border border-gray-200 overflow-hidden">
          {visible.map((att) => (
            <li
              key={att.id}
              className="flex items-center justify-between px-4 py-3 bg-white hover:bg-gray-50"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-lg" aria-hidden="true">
                  {fileIcon(att.mimeType)}
                </span>
                <div className="min-w-0">
                  <p className="text-sm text-gray-800 font-medium truncate">
                    {att.fileName}
                  </p>
                  <p className="text-xs text-gray-400">
                    {formatBytes(att.fileSize)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 ml-4 shrink-0">
                <button
                  type="button"
                  onClick={() => handleDownload(att.id, att.fileName)}
                  className="text-xs text-[#0F5132] hover:underline"
                >
                  Download
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(att.id, att.fileName)}
                  className="text-xs text-red-600 hover:underline"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
