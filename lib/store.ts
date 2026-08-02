import { CourseFile } from "./types";

const INDEX_KEY = "cfp:index"; // array of course file ids
const FILE_KEY = (id: string) => `cfp:file:${id}`;

function isBrowser() {
  return typeof window !== "undefined";
}

export function listCourseFileIds(): string[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(INDEX_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function saveIndex(ids: string[]) {
  if (!isBrowser()) return;
  window.localStorage.setItem(INDEX_KEY, JSON.stringify(ids));
}

export function listCourseFiles(): CourseFile[] {
  return listCourseFileIds()
    .map((id) => getCourseFile(id))
    .filter((cf): cf is CourseFile => !!cf)
    .sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1));
}

export function getCourseFile(id: string): CourseFile | null {
  if (!isBrowser()) return null;
  try {
    const raw = window.localStorage.getItem(FILE_KEY(id));
    return raw ? (JSON.parse(raw) as CourseFile) : null;
  } catch {
    return null;
  }
}

export function saveCourseFile(cf: CourseFile) {
  if (!isBrowser()) return;
  const updated: CourseFile = { ...cf, updatedAt: new Date().toISOString() };
  window.localStorage.setItem(FILE_KEY(cf.id), JSON.stringify(updated));
  const ids = listCourseFileIds();
  if (!ids.includes(cf.id)) {
    saveIndex([...ids, cf.id]);
  }
}

export function deleteCourseFile(id: string) {
  if (!isBrowser()) return;
  window.localStorage.removeItem(FILE_KEY(id));
  saveIndex(listCourseFileIds().filter((existing) => existing !== id));
}

export function seedIfEmpty(seed: CourseFile) {
  if (!isBrowser()) return;
  const ids = listCourseFileIds();
  if (ids.length === 0) {
    saveCourseFile(seed);
  }
}
