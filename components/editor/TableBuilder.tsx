"use client";

import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface TableColumn<T> {
  key: keyof T;
  label: string;
  type?: "text" | "number" | "date";
  width?: string;
}

interface TableBuilderProps<T extends { id: string }> {
  columns: TableColumn<T>[];
  rows: T[];
  onChange: (rows: T[]) => void;
  createRow: () => T;
  addLabel?: string;
}

export function TableBuilder<T extends { id: string }>({
  columns,
  rows,
  onChange,
  createRow,
  addLabel = "Add row",
}: TableBuilderProps<T>) {
  function updateCell(id: string, key: keyof T, value: string | number) {
    onChange(rows.map((row) => (row.id === id ? { ...row, [key]: value } : row)));
  }

  function removeRow(id: string) {
    onChange(rows.filter((row) => row.id !== id));
  }

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto rounded-xl border border-blue-100">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead>
            <tr className="bg-offwhite text-left">
              {columns.map((col) => (
                <th
                  key={String(col.key)}
                  style={{ width: col.width }}
                  className="px-4 py-3 font-display text-xs uppercase tracking-wide text-blue-800"
                >
                  {col.label}
                </th>
              ))}
              <th className="w-10" />
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan={columns.length + 1} className="px-4 py-8 text-center text-ink/40">
                  No rows yet.
                </td>
              </tr>
            )}
            {rows.map((row) => (
              <tr key={row.id} className="border-t border-blue-50">
                {columns.map((col) => (
                  <td key={String(col.key)} className="px-2 py-2">
                    <input
                      type={col.type === "number" ? "number" : col.type === "date" ? "date" : "text"}
                      value={String(row[col.key] ?? "")}
                      onChange={(e) =>
                        updateCell(
                          row.id,
                          col.key,
                          col.type === "number" ? Number(e.target.value) : e.target.value
                        )
                      }
                      className="w-full rounded-md border border-transparent bg-transparent px-2 py-1.5 outline-none focus:border-brown-500 focus:bg-white focus:ring-1 focus:ring-brown-500"
                    />
                  </td>
                ))}
                <td className="px-2">
                  <button
                    onClick={() => removeRow(row.id)}
                    aria-label="Remove row"
                    className="rounded-full p-1.5 text-blue-300 hover:bg-red-50 hover:text-red-500"
                  >
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Button variant="outline" size="sm" onClick={() => onChange([...rows, createRow()])}>
        <Plus size={14} />
        {addLabel}
      </Button>
    </div>
  );
}
