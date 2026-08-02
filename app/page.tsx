"use client";

import { motion } from "framer-motion";
import { BookOpen, ClipboardList, GraduationCap } from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { SectionCard } from "@/components/home/SectionCard";

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <section className="mx-auto max-w-5xl px-6 py-28 text-center md:px-10">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="eyebrow mb-6 text-brown-500"
        >
          02 — What is a Course File?
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-3xl text-blue-800 md:text-5xl"
        >
          One structured record of everything you taught,
          assessed, and improved this semester.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mx-auto mt-8 max-w-2xl text-ink/70"
        >
          A Course File is the institutional evidence trail for a subject —
          syllabus, teaching plan, attendance, assignments, assessments and
          outcomes — bundled in a fixed order for audits and accreditation.
          Course File Portal turns that folder of loose paperwork into a
          guided, auto-saving digital workspace.
        </motion.p>
      </section>

      <section className="bg-offwhite px-6 py-28 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow mb-4 text-brown-500">03 — The Structure</p>
              <h2 className="font-display text-3xl text-blue-800 md:text-4xl">
                Three parts. Eighteen sections. One export.
              </h2>
            </div>
            <div className="rule w-full max-w-xs md:w-64" />
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <SectionCard
              index="Part I"
              title="Planning & Design"
              description="Everything decided before day one of the semester."
              icon={BookOpen}
              delay={0}
              items={[
                "Academic calendar & time-table",
                "Syllabus copy and structure",
                "Teaching / lesson plan",
                "CO-PO-PSO mapping matrix",
              ]}
            />
            <SectionCard
              index="Part II"
              title="Delivery Records"
              description="Evidence collected while the course was running."
              icon={ClipboardList}
              delay={0.12}
              items={[
                "Attendance sheet",
                "Module-wise study material",
                "Mid / end term papers & solutions",
                "Assignments, ICT material, practical records",
              ]}
            />
            <SectionCard
              index="Part III"
              title="Outcomes & Reflection"
              description="What the course achieved — and what comes next."
              icon={GraduationCap}
              delay={0.24}
              items={[
                "Continuous assessment sheet",
                "Beyond-syllabus activities",
                "Slow / advanced learner action taken",
                "Final grades, feedback & CO attainment",
              ]}
            />
          </div>
        </div>
      </section>

      <section className="px-6 py-28 text-center md:px-10">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-display text-3xl text-blue-800 md:text-5xl"
        >
          Ready when you are.
        </motion.h2>
        <p className="mx-auto mt-6 max-w-md text-ink/70">
          Start a new course file, and let the sidebar guide you section by
          section, right through to a print-ready PDF.
        </p>
      </section>
    </>
  );
}
