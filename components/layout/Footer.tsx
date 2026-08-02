import Link from "next/link";
import { FileStack } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-blue-800 px-6 py-16 text-white md:px-10 no-print">
      <div className="mx-auto max-w-7xl">
        <div className="rule mb-10 opacity-40" />
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div>
            <div className="mb-4 flex items-center gap-2 font-display text-lg">
              <FileStack size={20} className="text-brown-200" />
              Course File Portal
            </div>
            <p className="max-w-xs text-sm text-white/60">
              A structured workspace for faculty to build, maintain, and export
              a complete academic course file.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 md:gap-20">
            <div>
              <p className="eyebrow mb-3 text-white/50">Navigate</p>
              <ul className="space-y-2 text-sm text-white/80">
                <li><Link href="/" className="hover-underline">Home</Link></li>
                <li><Link href="/dashboard" className="hover-underline">Dashboard</Link></li>
                <li><Link href="/about" className="hover-underline">About</Link></li>
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-3 text-white/50">Structure</p>
              <ul className="space-y-2 text-sm text-white/80">
                <li>Part I — Planning</li>
                <li>Part II — Delivery Records</li>
                <li>Part III — Outcomes</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 text-xs text-white/40 md:flex-row md:justify-between">
          <span>&copy; {new Date().getFullYear()} Course File Portal. All data stays in your browser.</span>
          <span>Built for academic quality assurance.</span>
        </div>
      </div>
    </footer>
  );
}
