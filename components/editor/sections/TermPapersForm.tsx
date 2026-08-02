"use client";

import { CourseFile } from "@/lib/types";
import { SaveState } from "@/hooks/useCourseFileStore";
import { FormSection } from "@/components/editor/FormSection";
import { FileUploadField } from "@/components/editor/FileUploadField";

interface Props {
  courseFile: CourseFile;
  update: (updater: (draft: CourseFile) => CourseFile) => void;
  saveState: SaveState;
}

export function TermPapersForm({ courseFile, update, saveState }: Props) {
  const data = courseFile.partII.midEndTermPapers;

  return (
    <FormSection
      number="9(c)"
      title="Mid Term and End Term Papers, Solutions"
      description="Keep question papers and model solutions organized by category."
      saveState={saveState}
    >
      <FileUploadField
        label="Mid Term Question Papers"
        files={data.midTermFiles}
        onChange={(midTermFiles) =>
          update((d) => ({ ...d, partII: { ...d.partII, midEndTermPapers: { ...d.partII.midEndTermPapers, midTermFiles } } }))
        }
      />
      <FileUploadField
        label="End Term Question Papers"
        files={data.endTermFiles}
        onChange={(endTermFiles) =>
          update((d) => ({ ...d, partII: { ...d.partII, midEndTermPapers: { ...d.partII.midEndTermPapers, endTermFiles } } }))
        }
      />
      <FileUploadField
        label="Model Solutions"
        files={data.solutionFiles}
        onChange={(solutionFiles) =>
          update((d) => ({ ...d, partII: { ...d.partII, midEndTermPapers: { ...d.partII.midEndTermPapers, solutionFiles } } }))
        }
      />
    </FormSection>
  );
}
