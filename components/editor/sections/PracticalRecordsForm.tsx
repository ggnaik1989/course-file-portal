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

export function PracticalRecordsForm({ courseFile, update, saveState }: Props) {
  const data = courseFile.partII.practicalRecords;

  return (
    <FormSection
      number="12(f)"
      title="Records of the Practical Conducted"
      description="Lab manual, lab attendance, and performance assessment records."
      saveState={saveState}
    >
      <FileUploadField
        label="Lab Manual"
        files={data.labManualFiles}
        onChange={(labManualFiles) =>
          update((d) => ({ ...d, partII: { ...d.partII, practicalRecords: { ...d.partII.practicalRecords, labManualFiles } } }))
        }
      />
      <FileUploadField
        label="Lab Attendance"
        files={data.attendanceFiles}
        onChange={(attendanceFiles) =>
          update((d) => ({ ...d, partII: { ...d.partII, practicalRecords: { ...d.partII.practicalRecords, attendanceFiles } } }))
        }
      />
      <FileUploadField
        label="Performance Assessment Records"
        files={data.performanceFiles}
        onChange={(performanceFiles) =>
          update((d) => ({ ...d, partII: { ...d.partII, practicalRecords: { ...d.partII.practicalRecords, performanceFiles } } }))
        }
      />
    </FormSection>
  );
}
