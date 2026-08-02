"use client";

import { CourseFile, AttendanceRow } from "@/lib/types";
import { SaveState } from "@/hooks/useCourseFileStore";
import { FormSection } from "@/components/editor/FormSection";
import { TableBuilder } from "@/components/editor/TableBuilder";
import { FileUploadField } from "@/components/editor/FileUploadField";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { uid } from "@/lib/utils";

interface Props {
  courseFile: CourseFile;
  update: (updater: (draft: CourseFile) => CourseFile) => void;
  saveState: SaveState;
}

export function AttendanceForm({ courseFile, update, saveState }: Props) {
  const data = courseFile.partII.attendance;

  return (
    <FormSection
      number="7(a)"
      title="Attendance Sheet of Course"
      description="Record roll-wise attendance, or attach a consolidated sheet / CSV export."
      saveState={saveState}
    >
      <TableBuilder<AttendanceRow>
        columns={[
          { key: "rollNo", label: "Roll No." },
          { key: "studentName", label: "Student Name" },
          { key: "present", label: "Present", type: "number" },
          { key: "total", label: "Total", type: "number" },
        ]}
        rows={data.rows}
        createRow={() => ({ id: uid(), rollNo: "", studentName: "", present: 0, total: 0 })}
        onChange={(rows) =>
          update((d) => ({ ...d, partII: { ...d.partII, attendance: { ...d.partII.attendance, rows } } }))
        }
        addLabel="Add student"
      />
      <div>
        <Label>Notes</Label>
        <Textarea
          value={data.notes}
          onChange={(e) =>
            update((d) => ({ ...d, partII: { ...d.partII, attendance: { ...d.partII.attendance, notes: e.target.value } } }))
          }
        />
      </div>
      <FileUploadField
        label="Attendance files (CSV / scanned sheet)"
        files={data.files}
        onChange={(files) =>
          update((d) => ({ ...d, partII: { ...d.partII, attendance: { ...d.partII.attendance, files } } }))
        }
      />
    </FormSection>
  );
}
