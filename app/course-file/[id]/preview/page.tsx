"use client";

import { notFound } from "next/navigation";
import { Download, Printer } from "lucide-react";
import { useCourseFile } from "@/hooks/useCourseFileStore";
import { Button } from "@/components/ui/button";
import { downloadCourseFilePdf } from "@/lib/pdf";
import { formatDate } from "@/lib/utils";

function Field({ label, value }: { label: string; value?: string }) {
  return (
    <p className="mb-1 text-sm">
      <span className="font-bold">{label}: </span>
      {value?.trim() ? value : "—"}
    </p>
  );
}

function Heading({ number, title }: { number: string; title: string }) {
  return (
    <div className="mb-4 mt-10 border-b-2 border-black pb-2">
      <h2 className="text-lg font-bold">
        {number !== "—" ? `${number}. ` : ""}
        {title}
      </h2>
    </div>
  );
}

function SimpleTable({ headers, rows }: { headers: string[]; rows: (string | number)[][] }) {
  if (rows.length === 0) {
    return <p className="mb-4 text-sm italic text-gray-500">No entries recorded.</p>;
  }
  return (
    <table className="mb-4 w-full border-collapse border border-black text-sm">
      <thead>
        <tr>
          {headers.map((h) => (
            <th key={h} className="border border-black px-2 py-1.5 text-left">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i}>
            {row.map((cell, j) => (
              <td key={j} className="border border-black px-2 py-1.5">
                {String(cell ?? "") || "—"}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function FileList({ label, names }: { label: string; names: string[] }) {
  return (
    <div className="mb-4">
      <p className="mb-1 text-sm font-bold">{label}</p>
      {names.length === 0 ? (
        <p className="text-sm italic text-gray-500">No files attached.</p>
      ) : (
        <ul className="list-inside list-disc text-sm">
          {names.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function PreviewPage({ params }: { params: { id: string } }) {
  const { courseFile, loaded } = useCourseFile(params.id);

  if (loaded && !courseFile) notFound();
  if (!courseFile) {
    return <div className="px-6 py-24 text-center text-ink/40">Loading…</div>;
  }

  const cf = courseFile;

  return (
    <div className="mx-auto max-w-4xl px-6 py-10 md:px-10">
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-blue-100 bg-white p-5">
        <div>
          <p className="eyebrow mb-1 text-brown-500">Preview & Export</p>
          <p className="font-display text-blue-800">{cf.cover.course || "Untitled Course File"}</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm" onClick={() => window.print()}>
            <Printer size={16} /> Print
          </Button>
          <Button size="sm" onClick={() => downloadCourseFilePdf(cf)}>
            <Download size={16} /> Download PDF
          </Button>
        </div>
      </div>

      <div className="print-doc rounded-2xl border border-blue-100 bg-white p-10 md:p-14">
        {/* Cover */}
        <div className="mb-10 text-center">
          <h1 className="mb-2 text-3xl font-bold tracking-wide">COURSE FILE</h1>
          <p className="text-xl">{cf.cover.course || "Untitled Course"}</p>
          <p className="text-base text-gray-600">{cf.cover.className || "Class not specified"}</p>
          <div className="mx-auto mt-6 max-w-sm text-left">
            <Field label="Faculty" value={cf.cover.facultyName} />
            <Field label="Department" value={cf.cover.department} />
            <Field label="Academic Year" value={cf.cover.academicYear} />
          </div>
        </div>

        <Heading number="1" title="Vision & Mission Statement" />
        <p className="mb-2 text-sm font-bold">Institute Vision</p>
        <p className="mb-4 text-sm">{cf.visionMission.instituteVision || "Not provided."}</p>
        <p className="mb-2 text-sm font-bold">Institute Mission</p>
        <p className="mb-4 text-sm">{cf.visionMission.instituteMission || "Not provided."}</p>
        <p className="mb-2 text-sm font-bold">Department Vision</p>
        <p className="mb-4 text-sm">{cf.visionMission.departmentVision || "Not provided."}</p>
        <p className="mb-2 text-sm font-bold">Department Mission</p>
        <p className="mb-4 text-sm">{cf.visionMission.departmentMission || "Not provided."}</p>

        <p className="mt-10 mb-2 text-center text-sm font-bold uppercase tracking-widest text-gray-500">Part I</p>

        <Heading number="2(a)" title="Academic Calendar of University and School" />
        <p className="mb-4 text-sm">{cf.partI.academicCalendar.notes || "No notes provided."}</p>
        <FileList label="Attached Files" names={cf.partI.academicCalendar.files.map((f) => f.name)} />

        <Heading number="3(b)" title="Class and Individual Time-table" />
        <SimpleTable
          headers={["Day", "Time", "Subject / Slot", "Room"]}
          rows={cf.partI.timetable.rows.map((r) => [r.day, r.time, r.subject, r.room ?? ""])}
        />
        <p className="mb-4 text-sm">{cf.partI.timetable.notes}</p>
        <FileList label="Attached Files" names={cf.partI.timetable.files.map((f) => f.name)} />

        <Heading number="4(c)" title="Syllabus Copy and Structure" />
        <p className="mb-4 text-sm">{cf.partI.syllabus.notes || "No notes provided."}</p>
        <FileList label="Attached Files" names={cf.partI.syllabus.files.map((f) => f.name)} />

        <Heading number="5(d)" title="Teaching Plan — Lesson Plan (Theory / Practical)" />
        <SimpleTable
          headers={["Week / Date", "Topic", "Mode"]}
          rows={cf.partI.teachingPlan.lessonPlanRows.map((r) => [r.weekOrDate, r.topic, r.mode])}
        />

        <Heading number="6(e)" title="Course Objectives, Outcomes & CO-PO-PSO Mapping" />
        <SimpleTable
          headers={["CO", ...cf.partI.coPoPso.poPsos]}
          rows={cf.partI.coPoPso.cos.map((co, i) => [
            co,
            ...cf.partI.coPoPso.poPsos.map((_, j) => {
              const v = cf.partI.coPoPso.matrix[i]?.[j] ?? 0;
              return v === 0 ? "–" : v;
            }),
          ])}
        />

        <p className="mt-10 mb-2 text-center text-sm font-bold uppercase tracking-widest text-gray-500">Part II</p>

        <Heading number="7(a)" title="Attendance Sheet of Course" />
        <SimpleTable
          headers={["Roll No.", "Student Name", "Present", "Total"]}
          rows={cf.partII.attendance.rows.map((r) => [r.rollNo, r.studentName, r.present, r.total])}
        />
        <p className="mb-4 text-sm">{cf.partII.attendance.notes}</p>
        <FileList label="Attached Files" names={cf.partII.attendance.files.map((f) => f.name)} />

        <Heading number="8(b)" title="Module-wise Course Study Material" />
        <SimpleTable
          headers={["Module", "Soft Copy Link", "Hard Copy Note"]}
          rows={cf.partII.studyMaterial.map((m) => [m.moduleName, m.softCopyLink, m.hardCopyNote])}
        />

        <Heading number="9(c)" title="Mid Term and End Term Papers, Solutions" />
        <FileList label="Mid Term Papers" names={cf.partII.midEndTermPapers.midTermFiles.map((f) => f.name)} />
        <FileList label="End Term Papers" names={cf.partII.midEndTermPapers.endTermFiles.map((f) => f.name)} />
        <FileList label="Model Solutions" names={cf.partII.midEndTermPapers.solutionFiles.map((f) => f.name)} />

        <Heading number="10(d)" title="Unit/Module-wise Assignment & Quiz Questions" />
        {cf.partII.assignments.length === 0 && (
          <p className="mb-4 text-sm italic text-gray-500">No assignment entries recorded.</p>
        )}
        {cf.partII.assignments.map((a) => (
          <div key={a.id} className="mb-4">
            <p className="text-sm font-bold">{a.unitOrModule || "Untitled Unit"}</p>
            <p className="mb-1 text-sm">{a.questionText}</p>
            <FileList label="Sample Evaluated Assignments" names={a.sampleFiles.map((f) => f.name)} />
          </div>
        ))}

        <Heading number="11(e)" title="ICT-based Material" />
        <SimpleTable
          headers={["Title", "Link", "Type"]}
          rows={cf.partII.ictMaterial.map((m) => [m.title, m.link, m.type])}
        />

        <Heading number="12(f)" title="Records of the Practical Conducted" />
        <FileList label="Lab Manual" names={cf.partII.practicalRecords.labManualFiles.map((f) => f.name)} />
        <FileList label="Lab Attendance" names={cf.partII.practicalRecords.attendanceFiles.map((f) => f.name)} />
        <FileList label="Performance Assessment" names={cf.partII.practicalRecords.performanceFiles.map((f) => f.name)} />

        <p className="mt-10 mb-2 text-center text-sm font-bold uppercase tracking-widest text-gray-500">Part III</p>

        <Heading number="13" title="Continuous Assessment Sheet" />
        <SimpleTable
          headers={["CO", "Internal Assessment", "Mid Term", "End Term", "Practical"]}
          rows={cf.partIII.continuousAssessment.rows.map((r) => [
            r.coLabel,
            r.internalAssessment,
            r.midTerm,
            r.endTerm,
            r.practical,
          ])}
        />

        <Heading number="14" title="Activities Conducted Beyond Syllabus" />
        {cf.partIII.beyondSyllabus.length === 0 && (
          <p className="mb-4 text-sm italic text-gray-500">No activities recorded.</p>
        )}
        {cf.partIII.beyondSyllabus.map((a) => (
          <div key={a.id} className="mb-4">
            <p className="text-sm font-bold">
              {a.activityName || "Untitled Activity"} — {a.date ? formatDate(a.date) : "—"}
            </p>
            <p className="mb-1 text-sm">{a.description}</p>
            <FileList label="Attachment" names={a.files.map((f) => f.name)} />
          </div>
        ))}

        <Heading number="15" title="Slow and Advanced Learners" />
        <p className="mb-2 text-sm font-bold">Action taken for slow learners</p>
        <p className="mb-4 text-sm">{cf.partIII.learners.slowLearnerActions || "Not provided."}</p>
        <p className="mb-2 text-sm font-bold">Action taken for advanced learners</p>
        <p className="mb-4 text-sm">{cf.partIII.learners.advancedLearnerActions || "Not provided."}</p>
        <p className="mb-2 text-sm font-bold">Improvements observed</p>
        <p className="mb-4 text-sm">{cf.partIII.learners.improvementsObserved || "Not provided."}</p>

        <Heading number="16" title="Final Grade Sheet of Course" />
        <p className="mb-4 text-sm">
          {cf.partIII.finalGradeSheet.notes || "To be attached post declaration of result."}
        </p>
        <FileList label="Attached Files" names={cf.partIII.finalGradeSheet.files.map((f) => f.name)} />

        <Heading number="17" title="Course Feedback by Faculty" />
        <p className="mb-4 text-sm">{cf.partIII.feedback.notes || "Not provided."}</p>

        <Heading number="18" title="Course Attainment" />
        <SimpleTable
          headers={["CO", "Target Level", "Attained Level", "Remarks"]}
          rows={cf.partIII.attainment.rows.map((r) => [r.coLabel, r.targetLevel, r.attainedLevel, r.remarks])}
        />
        <p className="mb-4 text-sm">{cf.partIII.attainment.notes}</p>

        <Heading number="—" title="Sign-off" />
        <div className="mt-16 grid grid-cols-2 gap-10">
          <div>
            <div className="mb-2 border-b border-black pb-12" />
            <p className="text-sm">Signature of Subject Teacher</p>
            <p className="text-sm font-bold">{cf.signOff.teacherName || "—"}</p>
          </div>
          <div>
            <div className="mb-2 border-b border-black pb-12" />
            <p className="text-sm">Signature of HoD / Director</p>
            <p className="text-sm font-bold">{cf.signOff.hodName || "—"}</p>
          </div>
        </div>
        <p className="mt-6 text-sm">Date: {cf.signOff.date ? formatDate(cf.signOff.date) : "—"}</p>
      </div>
    </div>
  );
}
