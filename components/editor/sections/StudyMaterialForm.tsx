"use client";

import { CourseFile, ModuleMaterial } from "@/lib/types";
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

export function StudyMaterialForm({ courseFile, update, saveState }: Props) {
  const items = courseFile.partII.studyMaterial;

  function setItems(next: ModuleMaterial[]) {
    update((d) => ({ ...d, partII: { ...d.partII, studyMaterial: next } }));
  }

  return (
    <FormSection
      number="8(b)"
      title="Module-wise Course Study Material"
      description="Soft copy links and hard copy notes, per module."
      saveState={saveState}
    >
      <RepeatableFieldList<ModuleMaterial>
        items={items}
        onChange={setItems}
        createItem={() => ({ id: uid(), moduleName: "", softCopyLink: "", hardCopyNote: "" })}
        addLabel="Add module"
        renderRow={(item, update) => (
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <Label>Module Name</Label>
              <Input value={item.moduleName} onChange={(e) => update({ moduleName: e.target.value })} />
            </div>
            <div>
              <Label>Soft Copy Link</Label>
              <Input value={item.softCopyLink} onChange={(e) => update({ softCopyLink: e.target.value })} />
            </div>
            <div>
              <Label>Hard Copy Note</Label>
              <Input value={item.hardCopyNote} onChange={(e) => update({ hardCopyNote: e.target.value })} />
            </div>
          </div>
        )}
      />
    </FormSection>
  );
}
