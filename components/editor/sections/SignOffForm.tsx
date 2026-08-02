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

const signOffSchema = z.object({
  teacherName: z.string().min(2, "Required"),
  hodName: z.string().min(2, "Required"),
  date: z.string().optional(),
});

type SignOffValues = z.infer<typeof signOffSchema>;

interface Props {
  courseFile: CourseFile;
  update: (updater: (draft: CourseFile) => CourseFile) => void;
  saveState: SaveState;
}

export function SignOffForm({ courseFile, update, saveState }: Props) {
  const {
    register,
    watch,
    formState: { errors },
  } = useForm<SignOffValues>({
    resolver: zodResolver(signOffSchema),
    defaultValues: courseFile.signOff,
    mode: "onChange",
  });

  const values = watch();

  useEffect(() => {
    update((draft) => ({ ...draft, signOff: { ...draft.signOff, ...values } }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(values)]);

  return (
    <FormSection
      number="—"
      title="Sign-off"
      description="Typed names are sufficient for digital sign-off; the PDF export leaves visual signature space."
      saveState={saveState}
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="teacherName">Signature of Subject Teacher (typed name)</Label>
          <Input id="teacherName" {...register("teacherName")} />
          {errors.teacherName && <p className="mt-1 text-xs text-red-500">{errors.teacherName.message}</p>}
        </div>
        <div>
          <Label htmlFor="hodName">Signature of HoD / Director (typed name)</Label>
          <Input id="hodName" {...register("hodName")} />
          {errors.hodName && <p className="mt-1 text-xs text-red-500">{errors.hodName.message}</p>}
        </div>
        <div>
          <Label htmlFor="date">Date</Label>
          <Input id="date" type="date" {...register("date")} />
        </div>
      </div>
    </FormSection>
  );
}
