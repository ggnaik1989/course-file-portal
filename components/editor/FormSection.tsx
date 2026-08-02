"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { Loader2, CheckCircle2 } from "lucide-react";
import { SaveState } from "@/hooks/useCourseFileStore";
import { cn } from "@/lib/utils";

interface FormSectionProps {
  number: string;
  title: string;
  description?: string;
  saveState?: SaveState;
  children: ReactNode;
}

export function FormSection({ number, title, description, saveState, children }: FormSectionProps) {
  return (
    <motion.div
      key={title}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow mb-2 text-brown-500">Section {number}</p>
          <h2 className="font-display text-2xl text-blue-800 md:text-3xl">{title}</h2>
          {description && <p className="mt-3 max-w-2xl text-sm text-ink/60">{description}</p>}
        </div>
        {saveState && saveState !== "idle" && (
          <span
            className={cn(
              "flex flex-shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium",
              saveState === "saving" ? "bg-blue-50 text-blue-600" : "bg-green-50 text-green-600"
            )}
          >
            {saveState === "saving" ? (
              <>
                <Loader2 size={12} className="animate-spin" /> Saving…
              </>
            ) : (
              <>
                <CheckCircle2 size={12} /> Saved
              </>
            )}
          </span>
        )}
      </div>
      <div className="rule mb-8 opacity-60" />
      <div className="space-y-6">{children}</div>
    </motion.div>
  );
}
