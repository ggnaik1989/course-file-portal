import { CourseFile } from "./types";
import { uid } from "./utils";

const SEED_ID = "seed-data-structures";

export function createSeedCourseFile(): CourseFile {
  const now = new Date().toISOString();
  return {
    id: SEED_ID,
    createdAt: now,
    updatedAt: now,
    cover: {
      facultyName: "Dr. Anita Deshmukh",
      course: "Data Structures & Algorithms",
      className: "S.Y. B.Tech (Computer Engineering) — Div A",
      academicYear: "2025–2026",
      department: "Department of Computer Engineering",
    },
    visionMission: {
      instituteVision:
        "To be a center of excellence in technical education, producing globally competent engineers.",
      instituteMission:
        "To provide quality education through modern infrastructure, industry linkages, and holistic development.",
      departmentVision:
        "To be recognized nationally for excellence in computer engineering education and research.",
      departmentMission:
        "To impart strong fundamentals, encourage innovation, and prepare students for industry and higher studies.",
    },
    partI: {
      academicCalendar: {
        notes:
          "University academic calendar for the odd semester circulated by the Controller of Examinations. School-level calendar attached with internal exam dates.",
        files: [
          { id: uid(), name: "university-academic-calendar-2025.pdf", addedAt: now },
          { id: uid(), name: "school-calendar-oddsem.pdf", addedAt: now },
        ],
      },
      timetable: {
        notes: "Lecture slots for theory; lab slots on Wednesday and Friday afternoons.",
        files: [{ id: uid(), name: "class-timetable-SYA.pdf", addedAt: now }],
        rows: [
          { id: uid(), day: "Monday", time: "09:00–10:00", subject: "DSA Theory", room: "LH-3" },
          { id: uid(), day: "Wednesday", time: "14:00–16:00", subject: "DSA Lab", room: "Lab-2" },
          { id: uid(), day: "Friday", time: "10:00–11:00", subject: "DSA Theory", room: "LH-3" },
        ],
      },
      syllabus: {
        notes:
          "University-prescribed syllabus copy for Data Structures & Algorithms, Semester III, including unit-wise breakup and reference books.",
        files: [{ id: uid(), name: "dsa-syllabus-copy.pdf", addedAt: now }],
      },
      teachingPlan: {
        lessonPlanRows: [
          { id: uid(), weekOrDate: "Week 1", topic: "Introduction, Arrays & Complexity", mode: "Theory" },
          { id: uid(), weekOrDate: "Week 2", topic: "Stacks & Queues", mode: "Both" },
          { id: uid(), weekOrDate: "Week 3", topic: "Linked Lists", mode: "Both" },
          { id: uid(), weekOrDate: "Week 4", topic: "Trees & Binary Search Trees", mode: "Theory" },
          { id: uid(), weekOrDate: "Week 5", topic: "Graph Traversal (BFS/DFS)", mode: "Practical" },
        ],
      },
      coPoPso: {
        cos: ["CO1", "CO2", "CO3", "CO4"],
        poPsos: ["PO1", "PO2", "PO3", "PSO1", "PSO2"],
        matrix: [
          [3, 2, 1, 2, 1],
          [2, 3, 2, 1, 2],
          [1, 2, 3, 2, 2],
          [2, 1, 2, 3, 3],
        ],
      },
    },
    partII: {
      attendance: {
        notes: "Consolidated attendance for theory sessions, semester to date.",
        files: [{ id: uid(), name: "attendance-consolidated.xlsx", addedAt: now }],
        rows: [
          { id: uid(), rollNo: "21", studentName: "Rohan Kulkarni", present: 26, total: 30 },
          { id: uid(), rollNo: "22", studentName: "Sanika Patil", present: 29, total: 30 },
          { id: uid(), rollNo: "23", studentName: "Imran Shaikh", present: 24, total: 30 },
        ],
      },
      studyMaterial: [
        { id: uid(), moduleName: "Module 1 — Arrays & Complexity", softCopyLink: "drive.google.com/module1", hardCopyNote: "Printed handout available in dept. library" },
        { id: uid(), moduleName: "Module 2 — Linked Lists", softCopyLink: "drive.google.com/module2", hardCopyNote: "Photocopy kept with lab assistant" },
      ],
      midEndTermPapers: {
        midTermFiles: [{ id: uid(), name: "midterm-question-paper.pdf", addedAt: now }],
        endTermFiles: [{ id: uid(), name: "endterm-question-paper.pdf", addedAt: now }],
        solutionFiles: [{ id: uid(), name: "endterm-model-solutions.pdf", addedAt: now }],
      },
      assignments: [
        {
          id: uid(),
          unitOrModule: "Unit 2 — Stacks & Queues",
          questionText: "Implement a stack using two queues and analyze time complexity.",
          sampleFiles: [{ id: uid(), name: "sample-evaluated-assignment-2.pdf", addedAt: now }],
        },
      ],
      ictMaterial: [
        { id: uid(), title: "NPTEL: Data Structures", link: "https://nptel.ac.in/courses/data-structures", type: "NPTEL" },
        { id: uid(), title: "Binary Tree Visualizer", link: "https://visualgo.net/en/bst", type: "Simulation" },
      ],
      practicalRecords: {
        labManualFiles: [{ id: uid(), name: "dsa-lab-manual.pdf", addedAt: now }],
        attendanceFiles: [{ id: uid(), name: "lab-attendance-sheet.pdf", addedAt: now }],
        performanceFiles: [{ id: uid(), name: "lab-performance-assessment.pdf", addedAt: now }],
      },
    },
    partIII: {
      continuousAssessment: {
        rows: [
          { id: uid(), coLabel: "CO1", internalAssessment: "18/20", midTerm: "22/25", endTerm: "42/50", practical: "23/25" },
          { id: uid(), coLabel: "CO2", internalAssessment: "17/20", midTerm: "20/25", endTerm: "40/50", practical: "24/25" },
        ],
      },
      beyondSyllabus: [
        {
          id: uid(),
          activityName: "Industry Visit — Persistent Systems",
          date: "2025-11-14",
          description: "Students observed enterprise software development workflows and DevOps practices.",
          files: [{ id: uid(), name: "industry-visit-report.pdf", addedAt: now }],
        },
      ],
      learners: {
        slowLearnerActions:
          "Conducted two remedial sessions on recursion and pointers; provided extra practice sheets.",
        advancedLearnerActions:
          "Assigned competitive programming problems on Codeforces; encouraged participation in coding club.",
        improvementsObserved:
          "Marked improvement in lab performance for slow learners; advanced learners showed strong problem-solving gains.",
      },
      finalGradeSheet: {
        notes: "To be attached after declaration of semester result by the university.",
        files: [],
      },
      feedback: {
        notes:
          "Students found the pace appropriate; requested more worked examples on tree traversal, incorporated in Week 4 revision.",
      },
      attainment: {
        notes: "CO attainment computed as per direct (80%) and indirect (20%) assessment weightage.",
        rows: [
          { id: uid(), coLabel: "CO1", targetLevel: "2.5", attainedLevel: "2.7", remarks: "Attained" },
          { id: uid(), coLabel: "CO2", targetLevel: "2.5", attainedLevel: "2.4", remarks: "Marginally below target" },
        ],
      },
    },
    signOff: {
      teacherName: "Dr. Anita Deshmukh",
      hodName: "Dr. Suresh Rao",
      date: new Date().toISOString().slice(0, 10),
    },
  };
}
