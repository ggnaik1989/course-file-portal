"use client";

import { CourseFile, ActivityEntry } from "@/lib/types";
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

export function BeyondSyllabusForm({ courseFile, update, saveState }: Props) {
  const items = courseFile.partIII.beyondSyllabus;

  function setItems(next: ActivityEntry[]) {
    update((d) => ({ ...d, partIII: { ...d.partIII, beyondSyllabus: next } }));
  }

  return (
    <FormSection
      number="14"
      title="Activities Conducted Beyond Syllabus"
      description="PBL, guest lectures, industry visits, and similar activities."
      saveState={saveState}
    >
      <RepeatableFieldList<ActivityEntry>
        items={items}
        onChange={setItems}
        createItem={() => ({ id: uid(), activityName: "", date: "", description: "", files: [] })}
        addLabel="Add activity"
        renderRow={(item, update) => (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label>Activity Name</Label>
                <Input value={item.activityName} onChange={(e) => update({ activityName: e.target.value })} />
              </div>
              <div>
                <Label>Date</Label>
                <Input type="date" value={item.date} onChange={(e) => update({ date: e.target.value })} />
              </div>
            </div>
            <div>
              <Label>Description</Label>
              <Textarea value={item.description} onChange={(e) => update({ description: e.target.value })} />
            </div>
            <FileUploadField label="Attachment" files={item.files} onChange={(files) => update({ files })} />
          </div>
        )}
      />
    </FormSection>
  );
}
