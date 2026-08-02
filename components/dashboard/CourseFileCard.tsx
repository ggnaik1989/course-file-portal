"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Trash2 } from "lucide-react";
import { CourseFile, SECTIONS } from "@/lib/types";
import { computeProgress } from "@/lib/courseFileFactory";
import { formatDate } from "@/lib/utils";
import { ProgressBar } from "./ProgressBar";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function CourseFileCard({
  file,
  onDelete,
  delay = 0,
}: {
  file: CourseFile;
  onDelete: (id: string) => void;
  delay?: number;
}) {
  const progress = computeProgress(file, SECTIONS);
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, delay }}
        className="group relative flex flex-col justify-between rounded-2xl border border-blue-100 bg-white p-6 transition-shadow hover:shadow-xl"
      >
        <Link href={`/course-file/${file.id}`} data-magnetic className="flex-1">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-lg text-blue-800 line-clamp-1">
                {file.cover.course || "Untitled Course"}
              </h3>
              <p className="mt-1 text-sm text-ink/60 line-clamp-1">
                {file.cover.className || "Class not set"}
              </p>
            </div>
            <ProgressBar value={progress} />
          </div>

          <div className="space-y-1 text-xs text-ink/50">
            <p>Faculty: {file.cover.facultyName || "—"}</p>
            <p>Last updated: {formatDate(file.updatedAt)}</p>
          </div>
        </Link>

        <div className="mt-6 flex items-center justify-between border-t border-blue-50 pt-4">
          <Link
            href={`/course-file/${file.id}`}
            data-magnetic
            className="hover-underline font-display text-xs text-blue-800"
          >
            Open workspace →
          </Link>
          <button
            onClick={() => setConfirmOpen(true)}
            aria-label="Delete course file"
            className="rounded-full p-2 text-blue-300 opacity-0 transition-all hover:bg-red-50 hover:text-red-500 group-hover:opacity-100"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </motion.div>

      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)} title="Delete this course file?">
        <p className="text-sm text-ink/70">
          This permanently removes &ldquo;{file.cover.course || "this course file"}&rdquo; and
          everything in it from this browser. This can&apos;t be undone.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="ghost" size="sm" onClick={() => setConfirmOpen(false)}>
            Cancel
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              onDelete(file.id);
              setConfirmOpen(false);
            }}
          >
            Delete permanently
          </Button>
        </div>
      </Dialog>
    </>
  );
}
