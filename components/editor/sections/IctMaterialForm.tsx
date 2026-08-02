"use client";

import { CourseFile, ICTEntry } from "@/lib/types";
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

export function IctMaterialForm({ courseFile, update, saveState }: Props) {
  const items = courseFile.partII.ictMaterial;

  function setItems(next: ICTEntry[]) {
    update((d) => ({ ...d, partII: { ...d.partII, ictMaterial: next } }));
  }

  return (
    <FormSection
      number="11(e)"
      title="ICT-based Material"
      description="Videos, simulations, NPTEL links, or other digital resources used."
      saveState={saveState}
    >
      <RepeatableFieldList<ICTEntry>
        items={items}
        onChange={setItems}
        createItem={() => ({ id: uid(), title: "", link: "", type: "" })}
        addLabel="Add resource"
        renderRow={(item, update) => (
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <Label>Title</Label>
              <Input value={item.title} onChange={(e) => update({ title: e.target.value })} />
            </div>
            <div>
              <Label>Link</Label>
              <Input value={item.link} onChange={(e) => update({ link: e.target.value })} />
            </div>
            <div>
              <Label>Type</Label>
              <Input value={item.type} onChange={(e) => update({ type: e.target.value })} placeholder="Video, Simulation…" />
            </div>
          </div>
        )}
      />
    </FormSection>
  );
}
