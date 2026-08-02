"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface SectionCardProps {
  index: string;
  title: string;
  description: string;
  items: string[];
  icon: LucideIcon;
  delay?: number;
}

export function SectionCard({ index, title, description, items, icon: Icon, delay = 0 }: SectionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className="group relative overflow-hidden rounded-2xl border border-blue-100 bg-white p-8 transition-all duration-500 hover:border-brown-300 hover:shadow-xl"
    >
      <div className="mb-6 flex items-start justify-between">
        <span className="eyebrow text-blue-300">{index}</span>
        <Icon size={28} className="text-brown-500 transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-6" />
      </div>
      <h3 className="mb-3 font-display text-2xl text-blue-800">{title}</h3>
      <p className="mb-6 text-sm text-ink/70">{description}</p>
      <ul className="space-y-2 text-sm text-ink/60">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-brown-500" />
            {item}
          </li>
        ))}
      </ul>
      <div className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brown-500 transition-transform duration-500 group-hover:scale-x-100" />
    </motion.div>
  );
}
