"use client";

import { useRouter } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { api } from "@/trpc/react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const subjectRow = z.object({
  subjectId: z.string().min(1, "Select a subject"),
  minimumRequiredMark: z.coerce.number().min(0).max(100),
  isRequired: z.boolean(),
});

const schema = z.object({
  name: z.string().min(1, "Required"),
  description: z.string().optional(),
  minimumAPS: z.coerce.number().min(0),
  programType: z.string().min(1, "Required"),
  nqfLevel: z.string().min(1).max(3),
  qualificationType: z.string().min(1, "Required"),
  yearsOfStudy: z.coerce.number().int().min(1),
  facultyId: z.string().min(1, "Select a faculty"),
  subjects: z.array(subjectRow),
  careerIds: z.array(z.string()),
  interestIds: z.array(z.string()),
});

type FormValues = z.infer<typeof schema>;

const PROGRAM_TYPES = ["Undergraduate", "Postgraduate", "Diploma", "Certificate", "Short Course"];
const QUALIFICATION_TYPES = ["Bachelor's Degree", "Honours", "Master's Degree", "Doctorate", "National Diploma", "Advanced Diploma", "Certificate"];
const NQF_LEVELS = ["5", "6", "7", "8", "9", "10"];

type Faculty = { facultyId: string; name: string };
type SubjectGroup = Record<string, { subjectId: string; label: string }[]>;
type Career = { careerId: string; label: string };
type Interest = { interestId: string; label: string };

type Props = {
  varsityId: string;
  courseId?: string;
  faculties: Faculty[];
  subjectGroups: SubjectGroup;
  careers: Career[];
  interests: Interest[];
  defaultValues?: Partial<FormValues>;
};

export default function CourseForm({
  varsityId,
  courseId,
  faculties,
  subjectGroups,
  careers,
  interests,
  defaultValues,
}: Props) {
  const router = useRouter();
  const isEditing = !!courseId;

  const allSubjects = Object.values(subjectGroups).flat();

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      subjects: [],
      careerIds: [],
      interestIds: [],
      ...defaultValues,
    },
  });

  const { fields, append, remove } = useFieldArray({ control, name: "subjects" });

  const selectedCareerIds = watch("careerIds");
  const selectedInterestIds = watch("interestIds");

  const create = api.adminCourses.create.useMutation({
    onSuccess: () => {
      toast.success("Course created");
      router.push(`/admin/universities/${varsityId}/courses`);
    },
    onError: () => toast.error("Failed to create course"),
  });

  const update = api.adminCourses.update.useMutation({
    onSuccess: () => {
      toast.success("Course updated");
      router.refresh();
    },
    onError: () => toast.error("Failed to update course"),
  });

  const onSubmit = (values: FormValues) => {
    if (isEditing) {
      update.mutate({ courseId, ...values });
    } else {
      create.mutate({ varsityId, ...values });
    }
  };

  const toggleArrayValue = (field: "careerIds" | "interestIds", value: string) => {
    const current = field === "careerIds" ? selectedCareerIds : selectedInterestIds;
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    setValue(field, next);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {/* Core fields */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide">Course details</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Course name" error={errors.name?.message} className="sm:col-span-2">
            <Input {...register("name")} placeholder="Bachelor of Science in Computer Science" />
          </Field>

          <Field label="Faculty" error={errors.facultyId?.message}>
            <Select
              onValueChange={(v) => setValue("facultyId", v, { shouldValidate: true })}
              defaultValue={defaultValues?.facultyId}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select faculty" />
              </SelectTrigger>
              <SelectContent>
                {faculties.map((f) => (
                  <SelectItem key={f.facultyId} value={f.facultyId}>
                    {f.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <Field label="Program type" error={errors.programType?.message}>
            <Select
              onValueChange={(v) => setValue("programType", v, { shouldValidate: true })}
              defaultValue={defaultValues?.programType}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                {PROGRAM_TYPES.map((t) => (
                  <SelectItem key={t} value={t}>{t}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <Field label="Qualification type" error={errors.qualificationType?.message}>
            <Select
              onValueChange={(v) => setValue("qualificationType", v, { shouldValidate: true })}
              defaultValue={defaultValues?.qualificationType}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select qualification" />
              </SelectTrigger>
              <SelectContent>
                {QUALIFICATION_TYPES.map((q) => (
                  <SelectItem key={q} value={q}>{q}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <Field label="NQF level" error={errors.nqfLevel?.message}>
            <Select
              onValueChange={(v) => setValue("nqfLevel", v, { shouldValidate: true })}
              defaultValue={defaultValues?.nqfLevel}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select level" />
              </SelectTrigger>
              <SelectContent>
                {NQF_LEVELS.map((l) => (
                  <SelectItem key={l} value={l}>Level {l}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <Field label="Years of study" error={errors.yearsOfStudy?.message}>
            <Input {...register("yearsOfStudy")} type="number" min={1} max={10} />
          </Field>

          <Field label="Minimum APS" error={errors.minimumAPS?.message}>
            <Input {...register("minimumAPS")} type="number" min={0} max={42} />
          </Field>

          <Field label="Description" error={errors.description?.message} className="sm:col-span-2">
            <Textarea
              {...register("description")}
              rows={3}
              placeholder="Optional course description…"
              className="resize-none"
            />
          </Field>
        </div>
      </section>

      {/* Subject requirements */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wide">Subject requirements</h2>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => append({ subjectId: "", minimumRequiredMark: 50, isRequired: true })}
          >
            + Add subject
          </Button>
        </div>

        {fields.length === 0 && (
          <p className="text-muted-foreground text-sm">
            No subject requirements added yet.
          </p>
        )}

        <div className="space-y-2">
          {fields.map((field, index) => (
            <div
              key={field.id}
              className="bg-muted/30 flex items-center gap-3 rounded-md border px-3 py-2"
            >
              <div className="flex-1">
                <Select
                  onValueChange={(v) =>
                    setValue(`subjects.${index}.subjectId`, v, { shouldValidate: true })
                  }
                  defaultValue={field.subjectId}
                >
                  <SelectTrigger className="h-8 text-sm">
                    <SelectValue placeholder="Select subject" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(subjectGroups).map(([category, subs]) => (
                      <div key={category}>
                        <div className="text-muted-foreground px-2 py-1 text-xs font-semibold">
                          {category}
                        </div>
                        {subs.map((s) => (
                          <SelectItem key={s.subjectId} value={s.subjectId} className="pl-4">
                            {s.label}
                          </SelectItem>
                        ))}
                      </div>
                    ))}
                  </SelectContent>
                </Select>
                {errors.subjects?.[index]?.subjectId && (
                  <p className="text-destructive mt-0.5 text-xs">
                    {errors.subjects[index].subjectId?.message}
                  </p>
                )}
              </div>

              <div className="flex w-24 items-center gap-1">
                <Input
                  {...register(`subjects.${index}.minimumRequiredMark`)}
                  type="number"
                  min={0}
                  max={100}
                  className="h-8 text-sm"
                  placeholder="Min %"
                />
              </div>

              <div className="flex items-center gap-1.5">
                <Checkbox
                  id={`req-${field.id}`}
                  checked={watch(`subjects.${index}.isRequired`)}
                  onCheckedChange={(v) =>
                    setValue(`subjects.${index}.isRequired`, !!v)
                  }
                />
                <Label htmlFor={`req-${field.id}`} className="cursor-pointer text-xs">
                  Required
                </Label>
              </div>

              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="text-destructive h-8 px-2 text-xs"
                onClick={() => remove(index)}
              >
                ×
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* Careers */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide">Related careers</h2>
        <div className="flex flex-wrap gap-2">
          {careers.map((c) => {
            const selected = selectedCareerIds.includes(c.careerId);
            return (
              <button
                key={c.careerId}
                type="button"
                onClick={() => toggleArrayValue("careerIds", c.careerId)}
                className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                  selected
                    ? "bg-primary text-primary-foreground border-primary"
                    : "hover:bg-muted border-border"
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Interests */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide">Related interests</h2>
        <div className="flex flex-wrap gap-2">
          {interests.map((i) => {
            const selected = selectedInterestIds.includes(i.interestId);
            return (
              <button
                key={i.interestId}
                type="button"
                onClick={() => toggleArrayValue("interestIds", i.interestId)}
                className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                  selected
                    ? "bg-primary text-primary-foreground border-primary"
                    : "hover:bg-muted border-border"
                }`}
              >
                {i.label}
              </button>
            );
          })}
        </div>
      </section>

      <div className="flex gap-3 border-t pt-4">
        <Button
          type="submit"
          disabled={isSubmitting || create.isPending || update.isPending}
        >
          {isSubmitting || create.isPending || update.isPending
            ? isEditing ? "Saving…" : "Creating…"
            : isEditing ? "Save changes" : "Create course"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.back()}>
          Cancel
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  className,
  children,
}: {
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className ?? ""}`}>
      <Label>{label}</Label>
      {children}
      {error && <p className="text-destructive text-xs">{error}</p>}
    </div>
  );
}
