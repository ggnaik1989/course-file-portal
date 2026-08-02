"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[92vh] flex-col justify-center overflow-hidden px-6 py-32 md:px-10">
      <div className="gradient-mesh absolute inset-0" />
      <div className="grain-overlay animate-grain" />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="eyebrow mb-6 text-brown-200"
        >
          01 — Academic Documentation, Reinvented
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="font-display text-white"
          style={{ fontSize: "clamp(2.5rem, 8vw, 6rem)", lineHeight: 1.02 }}
        >
          The Course File,
          <br />
          <span className="text-brown-200">finally organized.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 max-w-xl text-lg text-white/75"
        >
          Build, fill in, and export a complete institutional Course File —
          Part I planning, Part II delivery records, Part III outcomes — in
          one guided workspace. No spreadsheets, no scattered folders.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-12 flex flex-wrap items-center gap-6"
        >
          <Link href="/dashboard" data-magnetic>
            <span className="font-display group inline-flex items-center gap-3 rounded-full bg-brown-500 px-8 py-4 text-white transition-colors hover:bg-brown-600">
              Create New Course File
              <ArrowDownRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </span>
          </Link>
          <Link href="/about" data-magnetic className="hover-underline font-display text-white/80">
            How it works
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
