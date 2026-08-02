import jsPDF from "jspdf";
import { CourseFile } from "./types";
import { formatDate } from "./utils";

const MARGIN = 15;
const PAGE_WIDTH = 210;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN * 2;
const PAGE_HEIGHT = 297;

class PdfWriter {
  doc: jsPDF;
  y: number;

  constructor() {
    this.doc = new jsPDF({ unit: "mm", format: "a4" });
    this.y = MARGIN;
  }

  private ensureSpace(height: number) {
    if (this.y + height > PAGE_HEIGHT - MARGIN) {
      this.doc.addPage();
      this.y = MARGIN;
    }
  }

  title(text: string) {
    this.ensureSpace(14);
    this.doc.setFont("times", "bold");
    this.doc.setFontSize(20);
    this.doc.text(text, PAGE_WIDTH / 2, this.y, { align: "center" });
    this.y += 10;
  }

  centered(text: string, size = 12) {
    this.ensureSpace(8);
    this.doc.setFont("times", "normal");
    this.doc.setFontSize(size);
    this.doc.text(text, PAGE_WIDTH / 2, this.y, { align: "center" });
    this.y += 7;
  }

  heading(number: string, text: string) {
    this.ensureSpace(12);
    this.y += 4;
    this.doc.setDrawColor(122, 78, 45);
    this.doc.setLineWidth(0.4);
    this.doc.line(MARGIN, this.y, PAGE_WIDTH - MARGIN, this.y);
    this.y += 6;
    this.doc.setFont("times", "bold");
    this.doc.setFontSize(13);
    const label = number && number !== "—" ? `${number}  ${text}` : text;
    this.doc.text(label, MARGIN, this.y);
    this.y += 7;
  }

  subheading(text: string) {
    this.ensureSpace(8);
    this.doc.setFont("times", "bold");
    this.doc.setFontSize(11);
    this.doc.text(text, MARGIN, this.y);
    this.y += 6;
  }

  paragraph(text: string) {
    if (!text) return;
    this.doc.setFont("times", "normal");
    this.doc.setFontSize(10.5);
    const lines = this.doc.splitTextToSize(text, CONTENT_WIDTH);
    for (const line of lines) {
      this.ensureSpace(5.5);
      this.doc.text(line, MARGIN, this.y);
      this.y += 5.5;
    }
    this.y += 2;
  }

  keyValue(key: string, value: string) {
    this.ensureSpace(6);
    this.doc.setFont("times", "bold");
    this.doc.setFontSize(10.5);
    this.doc.text(`${key}:`, MARGIN, this.y);
    this.doc.setFont("times", "normal");
    const lines = this.doc.splitTextToSize(value || "—", CONTENT_WIDTH - 45);
    this.doc.text(lines, MARGIN + 45, this.y);
    this.y += 5.5 * Math.max(lines.length, 1);
  }

  bulletList(items: string[]) {
    this.doc.setFont("times", "normal");
    this.doc.setFontSize(10.5);
    for (const item of items) {
      const lines = this.doc.splitTextToSize(`•  ${item}`, CONTENT_WIDTH);
      for (const line of lines) {
        this.ensureSpace(5.5);
        this.doc.text(line, MARGIN, this.y);
        this.y += 5.5;
      }
    }
    this.y += 2;
  }

  table(headers: string[], rows: string[][]) {
    if (rows.length === 0) {
      this.paragraph("No entries recorded.");
      return;
    }
    const colWidth = CONTENT_WIDTH / headers.length;
    this.ensureSpace(8);
    this.doc.setFont("times", "bold");
    this.doc.setFontSize(9.5);
    headers.forEach((h, i) => {
      this.doc.text(h, MARGIN + i * colWidth, this.y);
    });
    this.y += 2;
    this.doc.setLineWidth(0.2);
    this.doc.line(MARGIN, this.y, PAGE_WIDTH - MARGIN, this.y);
    this.y += 5;

    this.doc.setFont("times", "normal");
    for (const row of rows) {
      const cellLines = row.map((cell) => this.doc.splitTextToSize(cell || "—", colWidth - 2));
      const rowHeight = Math.max(...cellLines.map((l) => l.length)) * 5;
      this.ensureSpace(rowHeight);
      cellLines.forEach((lines, i) => {
        this.doc.text(lines, MARGIN + i * colWidth, this.y);
      });
      this.y += rowHeight + 1.5;
    }
    this.y += 3;
  }

  fileList(label: string, names: string[]) {
    this.subheading(label);
    if (names.length === 0) {
      this.paragraph("No files attached.");
    } else {
      this.bulletList(names);
    }
  }

  pageBreak() {
    this.doc.addPage();
    this.y = MARGIN;
  }
}

export function exportCourseFileToPdf(cf: CourseFile): jsPDF {
  const w = new PdfWriter();

  // Cover page
  w.y = 70;
  w.title("COURSE FILE");
  w.y += 10;
  w.centered(cf.cover.course || "Untitled Course", 16);
  w.centered(cf.cover.className || "Class not specified", 12);
  w.y += 10;
  w.keyValue("Faculty", cf.cover.facultyName);
  w.keyValue("Department", cf.cover.department || "—");
  w.keyValue("Academic Year", cf.cover.academicYear || "—");

  w.pageBreak();

  // Section 1 — Vision & Mission
  w.heading("1", "Vision & Mission Statement");
  w.subheading("Institute Vision");
  w.paragraph(cf.visionMission.instituteVision || "Not provided.");
  w.subheading("Institute Mission");
  w.paragraph(cf.visionMission.instituteMission || "Not provided.");
  w.subheading("Department Vision");
  w.paragraph(cf.visionMission.departmentVision || "Not provided.");
  w.subheading("Department Mission");
  w.paragraph(cf.visionMission.departmentMission || "Not provided.");

  // Part I
  w.heading("2(a)", "Academic Calendar of University and School");
  w.paragraph(cf.partI.academicCalendar.notes || "No notes provided.");
  w.fileList("Attached Files", cf.partI.academicCalendar.files.map((f) => f.name));

  w.heading("3(b)", "Class and Individual Time-table");
  w.table(
    ["Day", "Time", "Subject / Slot", "Room"],
    cf.partI.timetable.rows.map((r) => [r.day, r.time, r.subject, r.room ?? ""])
  );
  w.paragraph(cf.partI.timetable.notes);
  w.fileList("Attached Files", cf.partI.timetable.files.map((f) => f.name));

  w.heading("4(c)", "Syllabus Copy and Structure");
  w.paragraph(cf.partI.syllabus.notes || "No notes provided.");
  w.fileList("Attached Files", cf.partI.syllabus.files.map((f) => f.name));

  w.heading("5(d)", "Teaching Plan — Lesson Plan (Theory / Practical)");
  w.table(
    ["Week / Date", "Topic", "Mode"],
    cf.partI.teachingPlan.lessonPlanRows.map((r) => [r.weekOrDate, r.topic, r.mode])
  );

  w.heading("6(e)", "Course Objectives, Outcomes & CO-PO-PSO Mapping");
  w.table(
    ["CO", ...cf.partI.coPoPso.poPsos],
    cf.partI.coPoPso.cos.map((co, i) => [
      co,
      ...cf.partI.coPoPso.poPsos.map((_, j) => {
        const v = cf.partI.coPoPso.matrix[i]?.[j] ?? 0;
        return v === 0 ? "–" : String(v);
      }),
    ])
  );

  // Part II
  w.heading("7(a)", "Attendance Sheet of Course");
  w.table(
    ["Roll No.", "Student Name", "Present", "Total"],
    cf.partII.attendance.rows.map((r) => [r.rollNo, r.studentName, String(r.present), String(r.total)])
  );
  w.paragraph(cf.partII.attendance.notes);
  w.fileList("Attached Files", cf.partII.attendance.files.map((f) => f.name));

  w.heading("8(b)", "Module-wise Course Study Material");
  w.table(
    ["Module", "Soft Copy Link", "Hard Copy Note"],
    cf.partII.studyMaterial.map((m) => [m.moduleName, m.softCopyLink, m.hardCopyNote])
  );

  w.heading("9(c)", "Mid Term and End Term Papers, Solutions");
  w.fileList("Mid Term Papers", cf.partII.midEndTermPapers.midTermFiles.map((f) => f.name));
  w.fileList("End Term Papers", cf.partII.midEndTermPapers.endTermFiles.map((f) => f.name));
  w.fileList("Model Solutions", cf.partII.midEndTermPapers.solutionFiles.map((f) => f.name));

  w.heading("10(d)", "Unit/Module-wise Assignment & Quiz Questions");
  cf.partII.assignments.forEach((a) => {
    w.subheading(a.unitOrModule || "Untitled Unit");
    w.paragraph(a.questionText);
    w.fileList("Sample Evaluated Assignments", a.sampleFiles.map((f) => f.name));
  });
  if (cf.partII.assignments.length === 0) w.paragraph("No assignment entries recorded.");

  w.heading("11(e)", "ICT-based Material");
  w.table(
    ["Title", "Link", "Type"],
    cf.partII.ictMaterial.map((m) => [m.title, m.link, m.type])
  );

  w.heading("12(f)", "Records of the Practical Conducted");
  w.fileList("Lab Manual", cf.partII.practicalRecords.labManualFiles.map((f) => f.name));
  w.fileList("Lab Attendance", cf.partII.practicalRecords.attendanceFiles.map((f) => f.name));
  w.fileList("Performance Assessment", cf.partII.practicalRecords.performanceFiles.map((f) => f.name));

  // Part III
  w.heading("13", "Continuous Assessment Sheet");
  w.table(
    ["CO", "Internal Assessment", "Mid Term", "End Term", "Practical"],
    cf.partIII.continuousAssessment.rows.map((r) => [
      r.coLabel,
      r.internalAssessment,
      r.midTerm,
      r.endTerm,
      r.practical,
    ])
  );

  w.heading("14", "Activities Conducted Beyond Syllabus");
  cf.partIII.beyondSyllabus.forEach((a) => {
    w.subheading(`${a.activityName || "Untitled Activity"} — ${formatDate(a.date || "")}`);
    w.paragraph(a.description);
    w.fileList("Attachment", a.files.map((f) => f.name));
  });
  if (cf.partIII.beyondSyllabus.length === 0) w.paragraph("No activities recorded.");

  w.heading("15", "Slow and Advanced Learners");
  w.subheading("Action taken for slow learners");
  w.paragraph(cf.partIII.learners.slowLearnerActions || "Not provided.");
  w.subheading("Action taken for advanced learners");
  w.paragraph(cf.partIII.learners.advancedLearnerActions || "Not provided.");
  w.subheading("Improvements observed");
  w.paragraph(cf.partIII.learners.improvementsObserved || "Not provided.");

  w.heading("16", "Final Grade Sheet of Course");
  w.paragraph(cf.partIII.finalGradeSheet.notes || "To be attached post declaration of result.");
  w.fileList("Attached Files", cf.partIII.finalGradeSheet.files.map((f) => f.name));

  w.heading("17", "Course Feedback by Faculty");
  w.paragraph(cf.partIII.feedback.notes || "Not provided.");

  w.heading("18", "Course Attainment");
  w.table(
    ["CO", "Target Level", "Attained Level", "Remarks"],
    cf.partIII.attainment.rows.map((r) => [r.coLabel, r.targetLevel, r.attainedLevel, r.remarks])
  );
  w.paragraph(cf.partIII.attainment.notes);

  // Sign-off
  w.heading("—", "Sign-off");
  w.y += 10;
  w.keyValue("Signature of Subject Teacher", cf.signOff.teacherName || "________________________");
  w.y += 12;
  w.keyValue("Signature of HoD / Director", cf.signOff.hodName || "________________________");
  w.y += 6;
  w.keyValue("Date", cf.signOff.date ? formatDate(cf.signOff.date) : "—");

  return w.doc;
}

export function downloadCourseFilePdf(cf: CourseFile) {
  const doc = exportCourseFileToPdf(cf);
  const filename = `${(cf.cover.course || "course-file").replace(/[^a-z0-9]+/gi, "-").toLowerCase()}.pdf`;
  doc.save(filename);
}
