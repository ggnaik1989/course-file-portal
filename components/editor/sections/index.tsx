import { CourseFile, SectionId } from "@/lib/types";
import { SaveState } from "@/hooks/useCourseFileStore";
import { CoverForm } from "./CoverForm";
import { VisionMissionForm } from "./VisionMissionForm";
import { AcademicCalendarForm } from "./AcademicCalendarForm";
import { TimetableForm } from "./TimetableForm";
import { SyllabusForm } from "./SyllabusForm";
import { TeachingPlanForm } from "./TeachingPlanForm";
import { CoPoPsoForm } from "./CoPoPsoForm";
import { AttendanceForm } from "./AttendanceForm";
import { StudyMaterialForm } from "./StudyMaterialForm";
import { TermPapersForm } from "./TermPapersForm";
import { AssignmentsForm } from "./AssignmentsForm";
import { IctMaterialForm } from "./IctMaterialForm";
import { PracticalRecordsForm } from "./PracticalRecordsForm";
import { ContinuousAssessmentForm } from "./ContinuousAssessmentForm";
import { BeyondSyllabusForm } from "./BeyondSyllabusForm";
import { LearnersForm } from "./LearnersForm";
import { FinalGradeSheetForm } from "./FinalGradeSheetForm";
import { FeedbackForm } from "./FeedbackForm";
import { AttainmentForm } from "./AttainmentForm";
import { SignOffForm } from "./SignOffForm";

export interface SectionFormProps {
  courseFile: CourseFile;
  update: (updater: (draft: CourseFile) => CourseFile) => void;
  saveState: SaveState;
}

export const SECTION_FORM_MAP: Record<SectionId, (props: SectionFormProps) => JSX.Element> = {
  cover: CoverForm,
  "vision-mission": VisionMissionForm,
  "academic-calendar": AcademicCalendarForm,
  timetable: TimetableForm,
  syllabus: SyllabusForm,
  "teaching-plan": TeachingPlanForm,
  "co-po-pso": CoPoPsoForm,
  attendance: AttendanceForm,
  "study-material": StudyMaterialForm,
  "term-papers": TermPapersForm,
  assignments: AssignmentsForm,
  "ict-material": IctMaterialForm,
  "practical-records": PracticalRecordsForm,
  "continuous-assessment": ContinuousAssessmentForm,
  "beyond-syllabus": BeyondSyllabusForm,
  learners: LearnersForm,
  "final-grade-sheet": FinalGradeSheetForm,
  feedback: FeedbackForm,
  attainment: AttainmentForm,
  "sign-off": SignOffForm,
};
