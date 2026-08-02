"use client";

import { CourseFile } from "@/lib/types";
import { SaveState } from "@/hooks/useCourseFileStore";
import { FormSection } from "@/components/editor/FormSection";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FileUploadField } from "@/components/editor/FileUploadField";

interface Props {
  courseFile: CourseFile;
  update: (updater: (draft: CourseFile) => CourseFile) => void;
  saveState: SaveState;
}

export function SyllabusForm({ courseFile, update, saveState }: Props) {
  const data = courseFile.partI.syllabus;

  return (
    <FormSection
      number="4(c)"
      title="Syllabus Copy and Structure"
      description="Attach the prescribed syllabus and summarize its unit-wise structure."
      saveState={saveState}
    >
      <div>
        <Label>Structure / notes</Label>
        <Textarea
          value={data.notes}
          onChange={(e) =>
            update((d) => ({ ...d, partI: { ...d.partI, syllabus: { ...d.partI.syllabus, notes: e.target.value } } }))
          }
        />
      </div>
      <FileUploadField
        label="Syllabus files"
        files={data.files}
        onChange={(files) => update((d) => ({ ...d, partI: { ...d.partI, syllabus: { ...d.partI.syllabus, files } } }))}
      />
    </FormSection>
  );
}
