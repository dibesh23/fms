"use client";

import { useRef, useState } from "react";

interface Props {
  onChange: (files: File[]) => void;
}

function fileIcon(type: string) {
  if (type.startsWith("image/")) return "🖼️";
  if (type === "application/pdf") return "📄";
  if (type.includes("spreadsheet") || type.includes("excel")) return "📊";
  if (type.includes("word")) return "📝";
  return "📎";
}

function formatBytes(n: number) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}

export function FilePickerField({ onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [dragOver, setDragOver] = useState(false);

  const add = (incoming: FileList | null) => {
    if (!incoming) return;
    const next = [...files, ...Array.from(incoming)];
    setFiles(next);
    onChange(next);
    // reset input so the same file can be picked again if removed
    if (inputRef.current) inputRef.current.value = "";
  };

  const remove = (index: number) => {
    const next = files.filter((_, i) => i !== index);
    setFiles(next);
    onChange(next);
  };

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          add(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        className={`border-2 border-dashed rounded-md px-4 py-4 text-center cursor-pointer transition-colors text-sm ${
          dragOver
            ? "border-[#0F5132] bg-green-50"
            : "border-gray-300 hover:border-[#0F5132] hover:bg-gray-50"
        }`}
      >
        <p className="text-gray-500">
          Drag & drop files here, or{" "}
          <span className="text-[#0F5132] font-medium">browse</span>
        </p>
        <p className="text-xs text-gray-400 mt-0.5">Max 10 MB per file</p>
        <input
          ref={inputRef}
          type="file"
          multiple
          className="hidden"
          onChange={(e) => add(e.target.files)}
        />
      </div>

      {files.length > 0 && (
        <ul className="mt-2 space-y-1">
          {files.map((f, i) => (
            <li
              key={i}
              className="flex items-center justify-between rounded-md border border-gray-200 bg-gray-50 px-3 py-2 text-sm"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span aria-hidden="true">{fileIcon(f.type)}</span>
                <span className="truncate text-gray-700">{f.name}</span>
                <span className="text-xs text-gray-400 shrink-0">
                  {formatBytes(f.size)}
                </span>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  remove(i);
                }}
                className="ml-3 text-xs text-red-500 hover:text-red-700 shrink-0"
                aria-label={`Remove ${f.name}`}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
