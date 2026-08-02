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

export function FeedbackForm({ courseFile, update, saveState }: Props) {
  const data = courseFile.partIII.feedback;

  return (
    <FormSection
      number="17"
      title="Course Feedback by Faculty"
      description="Indirect assessment based on course outcomes."
      saveState={saveState}
    >
      <div>
        <Label>Feedback summary</Label>
        <Textarea
          value={data.notes}
          onChange={(e) => update((d) => ({ ...d, partIII: { ...d.partIII, feedback: { notes: e.target.value } } }))}
        />
      </div>
    </FormSection>
  );
}
