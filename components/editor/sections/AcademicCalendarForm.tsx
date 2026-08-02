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

export function AcademicCalendarForm({ courseFile, update, saveState }: Props) {
  const data = courseFile.partI.academicCalendar;

  return (
    <FormSection
      number="2(a)"
      title="Academic Calendar of University and School"
      description="Upload the official calendars and add any relevant notes."
      saveState={saveState}
    >
      <div>
        <Label>Notes</Label>
        <Textarea
          value={data.notes}
          onChange={(e) =>
            update((d) => ({
              ...d,
              partI: { ...d.partI, academicCalendar: { ...d.partI.academicCalendar, notes: e.target.value } },
            }))
          }
        />
      </div>
      <FileUploadField
        label="Calendar files"
        files={data.files}
        onChange={(files) =>
          update((d) => ({
            ...d,
            partI: { ...d.partI, academicCalendar: { ...d.partI.academicCalendar, files } },
          }))
        }
      />
    </FormSection>
  );
}
