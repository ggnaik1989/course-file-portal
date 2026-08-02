// ---------------------------------------------------------------------------
// Course File Portal — core data model
// A single typed interface covering every field in the institutional
// Course File structure (Part I / II / III), designed so it can later be
// persisted to a real database with minimal refactor.
// ---------------------------------------------------------------------------

export interface FileRef {
  id: string;
  name: string;
  addedAt: string; // ISO date
  note?: string;
}

export interface CoverDetails {
  facultyName: string;
  course: string;
  className: string;
  academicYear?: string;
  department?: string;
}

export interface VisionMission {
  instituteVision: string;
  instituteMission: string;
  departmentVision: string;
  departmentMission: string;
}

export interface TimetableRow {
  id: string;
  day: string;
  time: string;
  subject: string;
  room?: string;
}

export interface AcademicCalendar {
  notes: string;
  files: FileRef[];
}

export interface Timetable {
  notes: string;
  files: FileRef[];
  rows: TimetableRow[];
}

export interface Syllabus {
  notes: string;
  files: FileRef[];
}

export interface LessonPlanRow {
  id: string;
  weekOrDate: string;
  topic: string;
  mode: "Theory" | "Practical" | "Both";
}

export interface TeachingPlan {
  lessonPlanRows: LessonPlanRow[];
}

export interface CoPoPsoMapping {
  cos: string[]; // course outcome labels, e.g. CO1, CO2...
  poPsos: string[]; // PO1, PO2 ... PSO1, PSO2 ...
  matrix: number[][]; // matrix[coIndex][poIndex] = 0-3 correlation level
}

export interface PartI {
  academicCalendar: AcademicCalendar;
  timetable: Timetable;
  syllabus: Syllabus;
  teachingPlan: TeachingPlan;
  coPoPso: CoPoPsoMapping;
}

export interface AttendanceRow {
  id: string;
  rollNo: string;
  studentName: string;
  present: number;
  total: number;
}

export interface Attendance {
  notes: string;
  files: FileRef[];
  rows: AttendanceRow[];
}

export interface ModuleMaterial {
  id: string;
  moduleName: string;
  softCopyLink: string;
  hardCopyNote: string;
}

export interface MidEndTermPapers {
  midTermFiles: FileRef[];
  endTermFiles: FileRef[];
  solutionFiles: FileRef[];
}

export interface AssignmentEntry {
  id: string;
  unitOrModule: string;
  questionText: string;
  sampleFiles: FileRef[];
}

export interface ICTEntry {
  id: string;
  title: string;
  link: string;
  type: string; // e.g. "Video", "Simulation", "NPTEL"
}

export interface PracticalRecords {
  labManualFiles: FileRef[];
  attendanceFiles: FileRef[];
  performanceFiles: FileRef[];
}

export interface PartII {
  attendance: Attendance;
  studyMaterial: ModuleMaterial[];
  midEndTermPapers: MidEndTermPapers;
  assignments: AssignmentEntry[];
  ictMaterial: ICTEntry[];
  practicalRecords: PracticalRecords;
}

export interface CARow {
  id: string;
  coLabel: string;
  internalAssessment: string;
  midTerm: string;
  endTerm: string;
  practical: string;
}

export interface ContinuousAssessment {
  rows: CARow[];
}

export interface ActivityEntry {
  id: string;
  activityName: string;
  date: string;
  description: string;
  files: FileRef[];
}

export interface SlowAdvancedLearners {
  slowLearnerActions: string;
  advancedLearnerActions: string;
  improvementsObserved: string;
}

export interface FinalGradeSheet {
  notes: string;
  files: FileRef[];
}

export interface CourseFeedback {
  notes: string;
}

export interface AttainmentRow {
  id: string;
  coLabel: string;
  targetLevel: string;
  attainedLevel: string;
  remarks: string;
}

export interface CourseAttainment {
  notes: string;
  rows: AttainmentRow[];
}

export interface PartIII {
  continuousAssessment: ContinuousAssessment;
  beyondSyllabus: ActivityEntry[];
  learners: SlowAdvancedLearners;
  finalGradeSheet: FinalGradeSheet;
  feedback: CourseFeedback;
  attainment: CourseAttainment;
}

export interface SignOff {
  teacherName: string;
  hodName: string;
  date: string;
}

export interface CourseFile {
  id: string;
  createdAt: string;
  updatedAt: string;
  cover: CoverDetails;
  visionMission: VisionMission;
  partI: PartI;
  partII: PartII;
  partIII: PartIII;
  signOff: SignOff;
}

// ---------------------------------------------------------------------------
// Section registry — drives the sidebar navigator, progress calculation and
// the right-hand editor pane. Every institutional section is listed here.
// ---------------------------------------------------------------------------

export type SectionId =
  | "cover"
  | "vision-mission"
  | "academic-calendar"
  | "timetable"
  | "syllabus"
  | "teaching-plan"
  | "co-po-pso"
  | "attendance"
  | "study-material"
  | "term-papers"
  | "assignments"
  | "ict-material"
  | "practical-records"
  | "continuous-assessment"
  | "beyond-syllabus"
  | "learners"
  | "final-grade-sheet"
  | "feedback"
  | "attainment"
  | "sign-off";

export interface SectionMeta {
  id: SectionId;
  number: string; // e.g. "2(a)"
  part: "Cover" | "Section 1" | "Part I" | "Part II" | "Part III" | "Sign-off";
  title: string;
}

export const SECTIONS: SectionMeta[] = [
  { id: "cover", number: "—", part: "Cover", title: "Cover Details" },
  {
    id: "vision-mission",
    number: "1",
    part: "Section 1",
    title: "Vision & Mission Statement",
  },
  {
    id: "academic-calendar",
    number: "2(a)",
    part: "Part I",
    title: "Academic Calendar of University and School",
  },
  {
    id: "timetable",
    number: "3(b)",
    part: "Part I",
    title: "Class and Individual Time-table",
  },
  {
    id: "syllabus",
    number: "4(c)",
    part: "Part I",
    title: "Syllabus Copy and Structure",
  },
  {
    id: "teaching-plan",
    number: "5(d)",
    part: "Part I",
    title: "Teaching Plan — Lesson Plan (Theory / Practical)",
  },
  {
    id: "co-po-pso",
    number: "6(e)",
    part: "Part I",
    title: "Course Objectives, Outcomes & CO-PO-PSO Mapping",
  },
  {
    id: "attendance",
    number: "7(a)",
    part: "Part II",
    title: "Attendance Sheet of Course",
  },
  {
    id: "study-material",
    number: "8(b)",
    part: "Part II",
    title: "Module-wise Course Study Material",
  },
  {
    id: "term-papers",
    number: "9(c)",
    part: "Part II",
    title: "Mid Term and End Term Papers, Solutions",
  },
  {
    id: "assignments",
    number: "10(d)",
    part: "Part II",
    title: "Unit-wise Assignment / Quiz Questions",
  },
  {
    id: "ict-material",
    number: "11(e)",
    part: "Part II",
    title: "ICT-based Material",
  },
  {
    id: "practical-records",
    number: "12(f)",
    part: "Part II",
    title: "Records of the Practical Conducted",
  },
  {
    id: "continuous-assessment",
    number: "13",
    part: "Part III",
    title: "Continuous Assessment Sheet",
  },
  {
    id: "beyond-syllabus",
    number: "14",
    part: "Part III",
    title: "Activities Conducted Beyond Syllabus",
  },
  {
    id: "learners",
    number: "15",
    part: "Part III",
    title: "Slow and Advanced Learners",
  },
  {
    id: "final-grade-sheet",
    number: "16",
    part: "Part III",
    title: "Final Grade Sheet of Course",
  },
  {
    id: "feedback",
    number: "17",
    part: "Part III",
    title: "Course Feedback by Faculty",
  },
  {
    id: "attainment",
    number: "18",
    part: "Part III",
    title: "Course Attainment",
  },
  { id: "sign-off", number: "—", part: "Sign-off", title: "Sign-off" },
];
