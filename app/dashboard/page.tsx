"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useCourseFileList } from "@/hooks/useCourseFileStore";
import { CourseFileCard } from "@/components/dashboard/CourseFileCard";
import { Button } from "@/components/ui/button";
import { createBlankCourseFile } from "@/lib/courseFileFactory";
import { saveCourseFile } from "@/lib/store";

export default function DashboardPage() {
  const { files, loaded, remove } = useCourseFileList();
  const router = useRouter();

  function handleCreate() {
    const cf = createBlankCourseFile();
    saveCourseFile(cf);
    router.push(`/course-file/${cf.id}`);
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
      <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="eyebrow mb-4 text-brown-500">Your Workspace</p>
          <h1 className="font-display text-4xl text-blue-800 md:text-5xl">
            Course Files
          </h1>
          <p className="mt-4 max-w-md text-ink/60">
            Everything you&apos;re building or have completed, saved
            automatically in this browser.
          </p>
        </div>
        <Button onClick={handleCreate} size="lg">
          <Plus size={18} />
          New Course File
        </Button>
      </div>

      {!loaded ? (
        <p className="text-ink/50">Loading…</p>
      ) : files.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-2xl border border-dashed border-blue-200 py-24 text-center"
        >
          <p className="text-ink/50">No course files yet.</p>
          <Button onClick={handleCreate} className="mt-6" variant="outline">
            Create your first course file
          </Button>
        </motion.div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {files.map((file, i) => (
            <CourseFileCard key={file.id} file={file} onDelete={remove} delay={i * 0.06} />
          ))}
        </div>
      )}
    </div>
  );
}
