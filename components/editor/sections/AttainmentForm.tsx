"use client";

import { CourseFile, AttainmentRow } from "@/lib/types";
import { SaveState } from "@/hooks/useCourseFileStore";
import { FormSection } from "@/components/editor/FormSection";
import { TableBuilder } from "@/components/editor/TableBuilder";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { uid } from "@/lib/utils";

interface Props {
  courseFile: CourseFile;
  update: (updater: (draft: CourseFile) => CourseFile) => void;
  saveState: SaveState;
}

export function AttainmentForm({ courseFile, update, saveState }: Props) {
  const data = courseFile.partIII.attainment;

  return (
    <FormSection
      number="18"
      title="Course Attainment"
      description="Summary of CO attainment after completion of the course."
      saveState={saveState}
    >
      <TableBuilder<AttainmentRow>
        columns={[
          { key: "coLabel", label: "CO" },
          { key: "targetLevel", label: "Target Level" },
          { key: "attainedLevel", label: "Attained Level" },
          { key: "remarks", label: "Remarks" },
        ]}
        rows={data.rows}
        createRow={() => ({ id: uid(), coLabel: "", targetLevel: "", attainedLevel: "", remarks: "" })}
        onChange={(rows) => update((d) => ({ ...d, partIII: { ...d.partIII, attainment: { ...d.partIII.attainment, rows } } }))}
        addLabel="Add CO row"
      />
      <div>
        <Label>Notes</Label>
        <Textarea
          value={data.notes}
          onChange={(e) => update((d) => ({ ...d, partIII: { ...d.partIII, attainment: { ...d.partIII.attainment, notes: e.target.value } } }))}
        />
      </div>
    </FormSection>
  );
}
