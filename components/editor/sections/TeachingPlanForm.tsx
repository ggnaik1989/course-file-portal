"use client";

import { CourseFile, LessonPlanRow } from "@/lib/types";
import { SaveState } from "@/hooks/useCourseFileStore";
import { FormSection } from "@/components/editor/FormSection";
import { RepeatableFieldList } from "@/components/editor/RepeatableFieldList";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { uid } from "@/lib/utils";

interface Props {
  courseFile: CourseFile;
  update: (updater: (draft: CourseFile) => CourseFile) => void;
  saveState: SaveState;
}

export function TeachingPlanForm({ courseFile, update, saveState }: Props) {
  const rows = courseFile.partI.teachingPlan.lessonPlanRows;

  function setRows(next: LessonPlanRow[]) {
    update((d) => ({ ...d, partI: { ...d.partI, teachingPlan: { lessonPlanRows: next } } }));
  }

  return (
    <FormSection
      number="5(d)"
      title="Teaching Plan"
      description="Lesson plan for theory and practical scheduling, week by week."
      saveState={saveState}
    >
      <RepeatableFieldList<LessonPlanRow>
        items={rows}
        onChange={setRows}
        createItem={() => ({ id: uid(), weekOrDate: "", topic: "", mode: "Theory" })}
        addLabel="Add lesson plan row"
        renderRow={(row, update) => (
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <Label>Week / Date</Label>
              <Input value={row.weekOrDate} onChange={(e) => update({ weekOrDate: e.target.value })} />
            </div>
            <div className="sm:col-span-1">
              <Label>Topic</Label>
              <Input value={row.topic} onChange={(e) => update({ topic: e.target.value })} />
            </div>
            <div>
              <Label>Mode</Label>
              <select
                value={row.mode}
                onChange={(e) => update({ mode: e.target.value as LessonPlanRow["mode"] })}
                className="w-full rounded-lg border border-blue-100 bg-white px-4 py-2.5 text-sm outline-none focus:border-brown-500 focus:ring-1 focus:ring-brown-500"
              >
                <option>Theory</option>
                <option>Practical</option>
                <option>Both</option>
              </select>
            </div>
          </div>
        )}
      />
    </FormSection>
  );
}
