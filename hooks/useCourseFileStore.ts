"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CourseFile } from "@/lib/types";
import {
  deleteCourseFile,
  getCourseFile,
  listCourseFiles,
  saveCourseFile,
  seedIfEmpty,
} from "@/lib/store";
import { createSeedCourseFile } from "@/lib/seed";
import { useDebouncedCallback } from "./useDebouncedCallback";

export type SaveState = "idle" | "saving" | "saved";

/** Hook for the dashboard: list + create + delete course files. */
export function useCourseFileList() {
  const [files, setFiles] = useState<CourseFile[]>([]);
  const [loaded, setLoaded] = useState(false);

  const refresh = useCallback(() => {
    setFiles(listCourseFiles());
  }, []);

  useEffect(() => {
    seedIfEmpty(createSeedCourseFile());
    refresh();
    setLoaded(true);
  }, [refresh]);

  const remove = useCallback(
    (id: string) => {
      deleteCourseFile(id);
      refresh();
    },
    [refresh]
  );

  return { files, loaded, refresh, remove };
}

/** Hook for the editor / preview pages: load one course file and autosave edits. */
export function useCourseFile(id: string) {
  const [courseFile, setCourseFile] = useState<CourseFile | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [saveState, setSaveState] = useState<SaveState>("idle");
  const latestRef = useRef<CourseFile | null>(null);

  useEffect(() => {
    seedIfEmpty(createSeedCourseFile());
    const found = getCourseFile(id);
    setCourseFile(found);
    latestRef.current = found;
    setLoaded(true);
  }, [id]);

  const persist = useDebouncedCallback((cf: CourseFile) => {
    saveCourseFile(cf);
    setSaveState("saved");
    window.setTimeout(() => setSaveState((s) => (s === "saved" ? "idle" : s)), 1800);
  }, 600);

  const update = useCallback(
    (updater: (draft: CourseFile) => CourseFile) => {
      setCourseFile((prev) => {
        if (!prev) return prev;
        const next = updater(prev);
        latestRef.current = next;
        setSaveState("saving");
        persist(next);
        return next;
      });
    },
    [persist]
  );

  return { courseFile, loaded, update, saveState };
}
