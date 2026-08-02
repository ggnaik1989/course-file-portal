import { uid } from "./utils";
import { CourseFile, SectionId } from "./types";

export function createBlankCourseFile(id?: string): CourseFile {
  const now = new Date().toISOString();
  return {
    id: id ?? uid(),
    createdAt: now,
    updatedAt: now,
    cover: {
      facultyName: "",
      course: "",
      className: "",
      academicYear: "",
      department: "",
    },
    visionMission: {
      instituteVision: "",
      instituteMission: "",
      departmentVision: "",
      departmentMission: "",
    },
    partI: {
      academicCalendar: { notes: "", files: [] },
      timetable: { notes: "", files: [], rows: [] },
      syllabus: { notes: "", files: [] },
      teachingPlan: { lessonPlanRows: [] },
      coPoPso: { cos: [], poPsos: [], matrix: [] },
    },
    partII: {
      attendance: { notes: "", files: [], rows: [] },
      studyMaterial: [],
      midEndTermPapers: { midTermFiles: [], endTermFiles: [], solutionFiles: [] },
      assignments: [],
      ictMaterial: [],
      practicalRecords: { labManualFiles: [], attendanceFiles: [], performanceFiles: [] },
    },
    partIII: {
      continuousAssessment: { rows: [] },
      beyondSyllabus: [],
      learners: {
        slowLearnerActions: "",
        advancedLearnerActions: "",
        improvementsObserved: "",
      },
      finalGradeSheet: { notes: "", files: [] },
      feedback: { notes: "" },
      attainment: { notes: "", rows: [] },
    },
    signOff: { teacherName: "", hodName: "", date: "" },
  };
}

/** Returns true if a given section has any meaningful content filled in. */
export function isSectionComplete(cf: CourseFile, id: SectionId): boolean {
  switch (id) {
    case "cover":
      return !!(cf.cover.facultyName && cf.cover.course && cf.cover.className);
    case "vision-mission":
      return !!(
        cf.visionMission.instituteVision || cf.visionMission.departmentVision
      );
    case "academic-calendar":
      return !!(cf.partI.academicCalendar.notes || cf.partI.academicCalendar.files.length);
    case "timetable":
      return !!(cf.partI.timetable.rows.length || cf.partI.timetable.files.length);
    case "syllabus":
      return !!(cf.partI.syllabus.notes || cf.partI.syllabus.files.length);
    case "teaching-plan":
      return cf.partI.teachingPlan.lessonPlanRows.length > 0;
    case "co-po-pso":
      return cf.partI.coPoPso.cos.length > 0 && cf.partI.coPoPso.poPsos.length > 0;
    case "attendance":
      return !!(cf.partII.attendance.rows.length || cf.partII.attendance.files.length);
    case "study-material":
      return cf.partII.studyMaterial.length > 0;
    case "term-papers":
      return !!(
        cf.partII.midEndTermPapers.midTermFiles.length ||
        cf.partII.midEndTermPapers.endTermFiles.length ||
        cf.partII.midEndTermPapers.solutionFiles.length
      );
    case "assignments":
      return cf.partII.assignments.length > 0;
    case "ict-material":
      return cf.partII.ictMaterial.length > 0;
    case "practical-records":
      return !!(
        cf.partII.practicalRecords.labManualFiles.length ||
        cf.partII.practicalRecords.attendanceFiles.length ||
        cf.partII.practicalRecords.performanceFiles.length
      );
    case "continuous-assessment":
      return cf.partIII.continuousAssessment.rows.length > 0;
    case "beyond-syllabus":
      return cf.partIII.beyondSyllabus.length > 0;
    case "learners":
      return !!(
        cf.partIII.learners.slowLearnerActions ||
        cf.partIII.learners.advancedLearnerActions
      );
    case "final-grade-sheet":
      return !!(cf.partIII.finalGradeSheet.notes || cf.partIII.finalGradeSheet.files.length);
    case "feedback":
      return !!cf.partIII.feedback.notes;
    case "attainment":
      return cf.partIII.attainment.rows.length > 0;
    case "sign-off":
      return !!(cf.signOff.teacherName && cf.signOff.hodName);
    default:
      return false;
  }
}

export function computeProgress(cf: CourseFile, sections: { id: SectionId }[]): number {
  const done = sections.filter((s) => isSectionComplete(cf, s.id)).length;
  return Math.round((done / sections.length) * 100);
}
