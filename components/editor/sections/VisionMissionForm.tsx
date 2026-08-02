"use client";

import { CourseFile } from "@/lib/types";
import { SaveState } from "@/hooks/useCourseFileStore";
import { FormSection } from "@/components/editor/FormSection";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface Props {
  courseFile: CourseFile;
  update: (updater: (draft: CourseFile) => CourseFile) => void;
  saveState: SaveState;
}

export function VisionMissionForm({ courseFile, update, saveState }: Props) {
  const vm = courseFile.visionMission;

  function set(field: keyof typeof vm, value: string) {
    update((draft) => ({
      ...draft,
      visionMission: { ...draft.visionMission, [field]: value },
    }));
  }

  return (
    <FormSection
      number="1"
      title="Vision & Mission Statement"
      description="Institute and department vision/mission, as published."
      saveState={saveState}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <Label>Institute Vision</Label>
          <Textarea value={vm.instituteVision} onChange={(e) => set("instituteVision", e.target.value)} />
        </div>
        <div>
          <Label>Institute Mission</Label>
          <Textarea value={vm.instituteMission} onChange={(e) => set("instituteMission", e.target.value)} />
        </div>
        <div>
          <Label>Department Vision</Label>
          <Textarea value={vm.departmentVision} onChange={(e) => set("departmentVision", e.target.value)} />
        </div>
        <div>
          <Label>Department Mission</Label>
          <Textarea value={vm.departmentMission} onChange={(e) => set("departmentMission", e.target.value)} />
        </div>
      </div>
    </FormSection>
  );
}
