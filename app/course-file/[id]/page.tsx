"use client";

import { useState } from "react";
import { notFound } from "next/navigation";
import { useCourseFile } from "@/hooks/useCourseFileStore";
import { Sidebar } from "@/components/editor/Sidebar";
import { SectionId } from "@/lib/types";
import { SECTION_FORM_MAP } from "@/components/editor/sections";

export default function CourseFileEditorPage({ params }: { params: { id: string } }) {
  const { courseFile, loaded, update, saveState } = useCourseFile(params.id);
  const [activeId, setActiveId] = useState<SectionId>("cover");

  if (loaded && !courseFile) {
    notFound();
  }

  if (!courseFile) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-24 text-center text-ink/40 md:px-10">
        Loading workspace…
      </div>
    );
  }

  const ActiveForm = SECTION_FORM_MAP[activeId];

  return (
    <div className="mx-auto flex max-w-7xl gap-8 px-6 py-10 md:px-10">
      <Sidebar courseFile={courseFile} activeId={activeId} onSelect={setActiveId} />
      <div className="min-w-0 flex-1 pb-24">
        <ActiveForm courseFile={courseFile} update={update} saveState={saveState} />
      </div>
    </div>
  );
}
