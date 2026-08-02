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

export function FinalGradeSheetForm({ courseFile, update, saveState }: Props) {
  const data = courseFile.partIII.finalGradeSheet;

  return (
    <FormSection
      number="16"
      title="Final Grade Sheet of Course"
      description="Attach after declaration of result by the university."
      saveState={saveState}
    >
      <div>
        <Label>Notes</Label>
        <Textarea
          value={data.notes}
          onChange={(e) =>
            update((d) => ({ ...d, partIII: { ...d.partIII, finalGradeSheet: { ...d.partIII.finalGradeSheet, notes: e.target.value } } }))
          }
        />
      </div>
      <FileUploadField
        label="Grade sheet file"
        files={data.files}
        onChange={(files) =>
          update((d) => ({ ...d, partIII: { ...d.partIII, finalGradeSheet: { ...d.partIII.finalGradeSheet, files } } }))
        }
      />
    </FormSection>
  );
}
