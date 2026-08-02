import { Accordion } from "@/components/ui/accordion";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-24 md:px-10">
      <p className="eyebrow mb-4 text-brown-500">About</p>
      <h1 className="font-display text-4xl text-blue-800 md:text-5xl">
        How Course File Portal works
      </h1>
      <p className="mt-6 text-lg text-ink/70">
        A course file gathers, in a fixed institutional order, everything
        that documents how a subject was planned, taught, assessed, and
        improved. This tool gives every section a dedicated form, saves your
        work automatically, and compiles everything into a single printable
        PDF when you&apos;re done.
      </p>

      <div className="mt-16">
        <h2 className="mb-6 font-display text-2xl text-blue-800">
          Frequently asked questions
        </h2>
        <Accordion
          items={[
            {
              id: "structure",
              title: "What's the overall structure?",
              content:
                "Cover details and a vision/mission statement come first, followed by Part I (planning: calendar, timetable, syllabus, teaching plan, CO-PO-PSO mapping), Part II (delivery records: attendance, study material, papers, assignments, ICT material, practical records), and Part III (outcomes: continuous assessment, extra-curricular activities, learner support, final grades, feedback, and attainment), ending in a sign-off block.",
            },
            {
              id: "saving",
              title: "Where is my data stored?",
              content:
                "Everything is saved to your browser's local storage as you type, with a short debounce and a small 'Saved' indicator. Nothing is sent to a server, so the data stays on this device and browser.",
            },
            {
              id: "export",
              title: "How do I export the finished file?",
              content:
                "Open any course file's workspace, click 'Preview & Export' in the sidebar, and use Download PDF or Print. The exported layout is a clean, formal document regardless of the app's visual style.",
            },
            {
              id: "progress",
              title: "How is completion percentage calculated?",
              content:
                "Each of the 20 sections is checked for meaningful content — a filled note, an uploaded file reference, or at least one row in a table — and the percentage reflects how many sections have something recorded.",
            },
          ]}
        />
      </div>
    </div>
  );
}
