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

export function LearnersForm({ courseFile, update, saveState }: Props) {
  const data = courseFile.partIII.learners;

  function set(field: keyof typeof data, value: string) {
    update((d) => ({ ...d, partIII: { ...d.partIII, learners: { ...d.partIII.learners, [field]: value } } }));
  }

  return (
    <FormSection
      number="15"
      title="Slow and Advanced Learners"
      description="Action taken (remedial classes, if any) and improvements observed."
      saveState={saveState}
    >
      <div>
        <Label>Action taken for slow learners</Label>
        <Textarea value={data.slowLearnerActions} onChange={(e) => set("slowLearnerActions", e.target.value)} />
      </div>
      <div>
        <Label>Action taken for advanced learners</Label>
        <Textarea value={data.advancedLearnerActions} onChange={(e) => set("advancedLearnerActions", e.target.value)} />
      </div>
      <div>
        <Label>Improvements observed</Label>
        <Textarea value={data.improvementsObserved} onChange={(e) => set("improvementsObserved", e.target.value)} />
      </div>
    </FormSection>
  );
}
