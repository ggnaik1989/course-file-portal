"use client";

import { CourseFile } from "@/lib/types";
import { SaveState } from "@/hooks/useCourseFileStore";
import { FormSection } from "@/components/editor/FormSection";
import { CoPoPsoMatrixEditor } from "@/components/editor/CoPoPsoMatrixEditor";

interface Props {
  courseFile: CourseFile;
  update: (updater: (draft: CourseFile) => CourseFile) => void;
  saveState: SaveState;
}

export function CoPoPsoForm({ courseFile, update, saveState }: Props) {
  return (
    <FormSection
      number="6(e)"
      title="Course Objective, Outcomes & CO-PO-PSO Mapping"
      description="Define course outcomes and their correlation with program outcomes / specific outcomes."
      saveState={saveState}
    >
      <CoPoPsoMatrixEditor
        value={courseFile.partI.coPoPso}
        onChange={(coPoPso) => update((d) => ({ ...d, partI: { ...d.partI, coPoPso } }))}
      />
    </FormSection>
  );
}
