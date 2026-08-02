"use client";

import { CourseFile, AssignmentEntry } from "@/lib/types";
import { SaveState } from "@/hooks/useCourseFileStore";
import { FormSection } from "@/components/editor/FormSection";
import { RepeatableFieldList } from "@/components/editor/RepeatableFieldList";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FileUploadField } from "@/components/editor/FileUploadField";
import { uid } from "@/lib/utils";

interface Props {
  courseFile: CourseFile;
  update: (updater: (draft: CourseFile) => CourseFile) => void;
  saveState: SaveState;
}

export function AssignmentsForm({ courseFile, update, saveState }: Props) {
  const items = courseFile.partII.assignments;

  function setItems(next: AssignmentEntry[]) {
    update((d) => ({ ...d, partII: { ...d.partII, assignments: next } }));
  }

  return (
    <FormSection
      number="10(d)"
      title="Unit/Module-wise Assignment & Quiz Questions"
      description="Include sample evaluated assignments where available."
      saveState={saveState}
    >
      <RepeatableFieldList<AssignmentEntry>
        items={items}
        onChange={setItems}
        createItem={() => ({ id: uid(), unitOrModule: "", questionText: "", sampleFiles: [] })}
        addLabel="Add assignment entry"
        renderRow={(item, update) => (
          <div className="space-y-4">
            <div>
              <Label>Unit / Module</Label>
              <Input value={item.unitOrModule} onChange={(e) => update({ unitOrModule: e.target.value })} />
            </div>
            <div>
              <Label>Question(s)</Label>
              <Textarea value={item.questionText} onChange={(e) => update({ questionText: e.target.value })} />
            </div>
            <FileUploadField
              label="Sample evaluated assignments"
              files={item.sampleFiles}
              onChange={(sampleFiles) => update({ sampleFiles })}
            />
          </div>
        )}
      />
    </FormSection>
  );
}
