"use client";

import { useCallback, useRef, useState } from "react";
import { FileText, Upload, X } from "lucide-react";
import { FileRef } from "@/lib/types";
import { uid } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface FileUploadFieldProps {
  files: FileRef[];
  onChange: (files: FileRef[]) => void;
  label?: string;
}

export function FileUploadField({ files, onChange, label }: FileUploadFieldProps) {
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const addFiles = useCallback(
    (fileList: FileList | null) => {
      if (!fileList) return;
      const additions: FileRef[] = Array.from(fileList).map((f) => ({
        id: uid(),
        name: f.name,
        addedAt: new Date().toISOString(),
      }));
      onChange([...files, ...additions]);
    },
    [files, onChange]
  );

  function removeFile(id: string) {
    onChange(files.filter((f) => f.id !== id));
  }

  return (
    <div>
      {label && <p className="mb-1.5 text-sm font-medium text-blue-800">{label}</p>}
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          addFiles(e.dataTransfer.files);
        }}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-6 py-8 text-center transition-colors",
          dragOver ? "border-brown-500 bg-brown-50" : "border-blue-100 hover:border-blue-300"
        )}
      >
        <Upload size={20} className="text-brown-500" />
        <p className="text-sm text-ink/60">
          Drag & drop files here, or <span className="text-blue-800 underline">browse</span>
        </p>
        <input
          ref={inputRef}
          type="file"
          multiple
          className="hidden"
          onChange={(e) => addFiles(e.target.files)}
        />
      </div>

      {files.length > 0 && (
        <ul className="mt-3 space-y-2">
          {files.map((f) => (
            <li
              key={f.id}
              className="flex items-center justify-between rounded-lg bg-offwhite px-4 py-2 text-sm"
            >
              <span className="flex items-center gap-2 text-ink/80">
                <FileText size={14} className="text-brown-500" />
                {f.name}
              </span>
              <button
                onClick={() => removeFile(f.id)}
                aria-label={`Remove ${f.name}`}
                className="text-blue-300 hover:text-red-500"
              >
                <X size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
