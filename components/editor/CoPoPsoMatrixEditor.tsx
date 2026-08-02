"use client";

import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CoPoPsoMapping } from "@/lib/types";

interface CoPoPsoMatrixEditorProps {
  value: CoPoPsoMapping;
  onChange: (value: CoPoPsoMapping) => void;
}

export function CoPoPsoMatrixEditor({ value, onChange }: CoPoPsoMatrixEditorProps) {
  const { cos, poPsos, matrix } = value;

  function addCo() {
    const label = `CO${cos.length + 1}`;
    onChange({
      ...value,
      cos: [...cos, label],
      matrix: [...matrix, poPsos.map(() => 0)],
    });
  }

  function addPoPso() {
    const label = poPsos.length < 6 ? `PO${poPsos.length + 1}` : `PSO${poPsos.length - 5}`;
    onChange({
      ...value,
      poPsos: [...poPsos, label],
      matrix: matrix.map((row) => [...row, 0]),
    });
  }

  function renameCo(index: number, name: string) {
    onChange({ ...value, cos: cos.map((c, i) => (i === index ? name : c)) });
  }

  function renamePoPso(index: number, name: string) {
    onChange({ ...value, poPsos: poPsos.map((p, i) => (i === index ? name : p)) });
  }

  function removeCo(index: number) {
    onChange({
      ...value,
      cos: cos.filter((_, i) => i !== index),
      matrix: matrix.filter((_, i) => i !== index),
    });
  }

  function removePoPso(index: number) {
    onChange({
      ...value,
      poPsos: poPsos.filter((_, i) => i !== index),
      matrix: matrix.map((row) => row.filter((_, i) => i !== index)),
    });
  }

  function setCell(row: number, col: number, level: number) {
    const nextMatrix = matrix.map((r, ri) =>
      ri === row ? r.map((v, ci) => (ci === col ? level : v)) : r
    );
    onChange({ ...value, matrix: nextMatrix });
  }

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto rounded-xl border border-blue-100">
        <table className="w-full min-w-[520px] border-collapse text-sm">
          <thead>
            <tr className="bg-offwhite">
              <th className="px-4 py-3 text-left font-display text-xs uppercase text-blue-800">
                CO \ PO/PSO
              </th>
              {poPsos.map((p, ci) => (
                <th key={ci} className="px-2 py-3 text-center">
                  <div className="flex items-center justify-center gap-1">
                    <input
                      value={p}
                      onChange={(e) => renamePoPso(ci, e.target.value)}
                      className="w-16 rounded-md border border-transparent bg-transparent px-1 py-1 text-center font-display text-xs text-blue-800 focus:border-brown-500 focus:bg-white"
                    />
                    <button onClick={() => removePoPso(ci)} className="text-blue-200 hover:text-red-500">
                      <Trash2 size={12} />
                    </button>
                  </div>
                </th>
              ))}
              <th className="w-10 px-2">
                <button onClick={addPoPso} aria-label="Add PO/PSO column" className="text-brown-500 hover:text-brown-600">
                  <Plus size={16} />
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {cos.map((co, ri) => (
              <tr key={ri} className="border-t border-blue-50">
                <td className="px-2 py-2">
                  <div className="flex items-center gap-1">
                    <input
                      value={co}
                      onChange={(e) => renameCo(ri, e.target.value)}
                      className="w-20 rounded-md border border-transparent bg-transparent px-2 py-1.5 font-display text-xs text-blue-800 focus:border-brown-500 focus:bg-white"
                    />
                    <button onClick={() => removeCo(ri)} className="text-blue-200 hover:text-red-500">
                      <Trash2 size={12} />
                    </button>
                  </div>
                </td>
                {poPsos.map((_, ci) => (
                  <td key={ci} className="px-2 py-2 text-center">
                    <select
                      value={matrix[ri]?.[ci] ?? 0}
                      onChange={(e) => setCell(ri, ci, Number(e.target.value))}
                      className="w-14 rounded-md border border-blue-100 bg-white px-1 py-1 text-center outline-none focus:border-brown-500"
                    >
                      <option value={0}>–</option>
                      <option value={1}>1</option>
                      <option value={2}>2</option>
                      <option value={3}>3</option>
                    </select>
                  </td>
                ))}
                <td />
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Button variant="outline" size="sm" onClick={addCo}>
        <Plus size={14} />
        Add Course Outcome
      </Button>
      <p className="text-xs text-ink/40">
        Correlation levels: 1 = Low, 2 = Medium, 3 = High, – = No correlation.
      </p>
    </div>
  );
}
