"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CourseFile } from "@/lib/types";
import { SaveState } from "@/hooks/useCourseFileStore";
import { FormSection } from "@/components/editor/FormSection";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

const coverSchema = z.object({
  facultyName: z.string().min(2, "Faculty name is required"),
  course: z.string().min(2, "Course name is required"),
  className: z.string().min(1, "Class is required"),
  academicYear: z.string().optional(),
  department: z.string().optional(),
});

type CoverFormValues = z.infer<typeof coverSchema>;

export function CoverForm({
  courseFile,
  update,
  saveState,
}: {
  courseFile: CourseFile;
  update: (updater: (draft: CourseFile) => CourseFile) => void;
  saveState: SaveState;
}) {
  const {
    register,
    watch,
    formState: { errors },
  } = useForm<CoverFormValues>({
    resolver: zodResolver(coverSchema),
    defaultValues: courseFile.cover,
    mode: "onChange",
  });

  const values = watch();

  useEffect(() => {
    update((draft) => ({ ...draft, cover: { ...draft.cover, ...values } }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(values)]);

  return (
    <FormSection
      number="—"
      title="Cover Details"
      description="This becomes the title block of your exported course file."
      saveState={saveState}
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="facultyName">Name of Faculty</Label>
          <Input id="facultyName" {...register("facultyName")} placeholder="Dr. Jane Doe" />
          {errors.facultyName && (
            <p className="mt-1 text-xs text-red-500">{errors.facultyName.message}</p>
          )}
        </div>
        <div>
          <Label htmlFor="course">Course</Label>
          <Input id="course" {...register("course")} placeholder="Data Structures & Algorithms" />
          {errors.course && <p className="mt-1 text-xs text-red-500">{errors.course.message}</p>}
        </div>
        <div>
          <Label htmlFor="className">Class</Label>
          <Input id="className" {...register("className")} placeholder="S.Y. B.Tech — Div A" />
          {errors.className && (
            <p className="mt-1 text-xs text-red-500">{errors.className.message}</p>
          )}
        </div>
        <div>
          <Label htmlFor="academicYear">Academic Year</Label>
          <Input id="academicYear" {...register("academicYear")} placeholder="2025–2026" />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="department">Department</Label>
          <Input id="department" {...register("department")} placeholder="Department of Computer Engineering" />
        </div>
      </div>
    </FormSection>
  );
}
