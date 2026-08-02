"use client";

import { CourseFile, TimetableRow } from "@/lib/types";
import { SaveState } from "@/hooks/useCourseFileStore";
import { FormSection } from "@/components/editor/FormSection";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FileUploadField } from "@/components/editor/FileUploadField";
import { TableBuilder } from "@/components/editor/TableBuilder";
import { uid } from "@/lib/utils";

interface Props {
  courseFile: CourseFile;
  update: (updater: (draft: CourseFile) => CourseFile) => void;
  saveState: SaveState;
}

export function TimetableForm({ courseFile, update, saveState }: Props) {
  const data = courseFile.partI.timetable;

  return (
    <FormSection
      number="3(b)"
      title="Class and Individual Time-table"
      description="Build the weekly slot table, or attach the official timetable file."
      saveState={saveState}
    >
      <TableBuilder<TimetableRow>
        columns={[
          { key: "day", label: "Day" },
          { key: "time", label: "Time" },
          { key: "subject", label: "Subject / Slot" },
          { key: "room", label: "Room" },
        ]}
        rows={data.rows}
        createRow={() => ({ id: uid(), day: "", time: "", subject: "", room: "" })}
        onChange={(rows) =>
          update((d) => ({ ...d, partI: { ...d.partI, timetable: { ...d.partI.timetable, rows } } }))
        }
        addLabel="Add slot"
      />
      <div>
        <Label>Notes</Label>
        <Textarea
          value={data.notes}
          onChange={(e) =>
            update((d) => ({
              ...d,
              partI: { ...d.partI, timetable: { ...d.partI.timetable, notes: e.target.value } },
            }))
          }
        />
      </div>
      <FileUploadField
        label="Timetable files"
        files={data.files}
        onChange={(files) =>
          update((d) => ({ ...d, partI: { ...d.partI, timetable: { ...d.partI.timetable, files } } }))
        }
      />
    </FormSection>
  );
}
