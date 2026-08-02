"use client";

import Link from "next/link";
import { Check, Eye } from "lucide-react";
import { CourseFile, SectionId, SECTIONS } from "@/lib/types";
import { computeProgress, isSectionComplete } from "@/lib/courseFileFactory";
import { cn } from "@/lib/utils";

interface SidebarProps {
  courseFile: CourseFile;
  activeId: SectionId;
  onSelect: (id: SectionId) => void;
}

const PARTS = ["Cover", "Section 1", "Part I", "Part II", "Part III", "Sign-off"] as const;

export function Sidebar({ courseFile, activeId, onSelect }: SidebarProps) {
  const progress = computeProgress(courseFile, SECTIONS);

  return (
    <aside className="no-print sticky top-20 flex h-[calc(100vh-6rem)] w-72 flex-shrink-0 flex-col rounded-2xl border border-blue-100 bg-white">
      <div className="border-b border-blue-50 p-5">
        <p className="truncate font-display text-sm text-blue-800">
          {courseFile.cover.course || "Untitled Course File"}
        </p>
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-blue-50">
          <div
            className="h-full rounded-full bg-brown-500 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-ink/50">{progress}% complete</p>
      </div>

      <nav className="flex-1 overflow-y-auto p-3">
        {PARTS.map((part) => {
          const sections = SECTIONS.filter((s) => s.part === part);
          if (sections.length === 0) return null;
          return (
            <div key={part} className="mb-4">
              <p className="px-3 py-1.5 text-[11px] font-display uppercase tracking-wide text-blue-300">
                {part}
              </p>
              {sections.map((s) => {
                const complete = isSectionComplete(courseFile, s.id);
                const active = activeId === s.id;
                return (
                  <button
                    key={s.id}
                    onClick={() => onSelect(s.id)}
                    className={cn(
                      "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm transition-colors",
                      active ? "bg-blue-50 text-blue-800" : "text-ink/70 hover:bg-offwhite"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border text-[10px]",
                        complete
                          ? "border-brown-500 bg-brown-500 text-white"
                          : "border-blue-200 text-blue-300"
                      )}
                    >
                      {complete ? <Check size={12} /> : s.number}
                    </span>
                    <span className="truncate">{s.title}</span>
                  </button>
                );
              })}
            </div>
          );
        })}
      </nav>

      <div className="border-t border-blue-50 p-4">
        <Link
          href={`/course-file/${courseFile.id}/preview`}
          className="flex items-center justify-center gap-2 rounded-full bg-blue-800 py-3 font-display text-sm text-white transition-colors hover:bg-blue-700"
        >
          <Eye size={16} />
          Preview & Export
        </Link>
      </div>
    </aside>
  );
}
