"use client";

import { ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface RepeatableFieldListProps<T extends { id: string }> {
  items: T[];
  onChange: (items: T[]) => void;
  createItem: () => T;
  renderRow: (item: T, update: (patch: Partial<T>) => void, index: number) => ReactNode;
  addLabel?: string;
  emptyLabel?: string;
}

export function RepeatableFieldList<T extends { id: string }>({
  items,
  onChange,
  createItem,
  renderRow,
  addLabel = "Add row",
  emptyLabel = "Nothing added yet.",
}: RepeatableFieldListProps<T>) {
  function updateItem(id: string, patch: Partial<T>) {
    onChange(items.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  }

  function removeItem(id: string) {
    onChange(items.filter((item) => item.id !== id));
  }

  function addItem() {
    onChange([...items, createItem()]);
  }

  return (
    <div className="space-y-4">
      {items.length === 0 && (
        <p className="rounded-xl border border-dashed border-blue-100 px-6 py-8 text-center text-sm text-ink/40">
          {emptyLabel}
        </p>
      )}

      <AnimatePresence initial={false}>
        {items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="relative rounded-xl border border-blue-100 bg-white p-5"
          >
            <button
              onClick={() => removeItem(item.id)}
              aria-label="Remove row"
              className="absolute right-3 top-3 rounded-full p-1.5 text-blue-300 hover:bg-red-50 hover:text-red-500"
            >
              <Trash2 size={14} />
            </button>
            {renderRow(item, (patch) => updateItem(item.id, patch), index)}
          </motion.div>
        ))}
      </AnimatePresence>

      <Button variant="outline" size="sm" onClick={addItem}>
        <Plus size={14} />
        {addLabel}
      </Button>
    </div>
  );
}
