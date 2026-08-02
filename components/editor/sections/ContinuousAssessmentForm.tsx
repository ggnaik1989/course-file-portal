"use client";

import { CourseFile, CARow } from "@/lib/types";
import { SaveState } from "@/hooks/useCourseFileStore";
import { FormSection } from "@/components/editor/FormSection";
import { TableBuilder } from "@/components/editor/TableBuilder";
import { uid } from "@/lib/utils";

interface Props {
  courseFile: CourseFile;
  update: (updater: (draft: CourseFile) => CourseFile) => void;
  saveState: SaveState;
}

export function ContinuousAssessmentForm({ courseFile, update, saveState }: Props) {
  const rows = courseFile.partIII.continuousAssessment.rows;

  return (
    <FormSection
      number="13"
      title="Continuous Assessment Sheet"
      description="Result as per CO for internal assessment, mid term, end term, and practicals."
      saveState={saveState}
    >
      <TableBuilder<CARow>
        columns={[
          { key: "coLabel", label: "CO" },
          { key: "internalAssessment", label: "Internal Assessment" },
          { key: "midTerm", label: "Mid Term" },
          { key: "endTerm", label: "End Term" },
          { key: "practical", label: "Practical" },
        ]}
        rows={rows}
        createRow={() => ({ id: uid(), coLabel: "", internalAssessment: "", midTerm: "", endTerm: "", practical: "" })}
        onChange={(rows) =>
          update((d) => ({ ...d, partIII: { ...d.partIII, continuousAssessment: { rows } } }))
        }
        addLabel="Add CO row"
      />
    </FormSection>
  );
}
