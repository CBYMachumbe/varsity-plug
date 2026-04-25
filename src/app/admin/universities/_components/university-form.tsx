"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { api } from "@/trpc/react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

const schema = z.object({
  name: z.string().min(1, "Required"),
  alias: z.string().min(1).max(10, "Max 10 characters"),
  location: z.string().min(1, "Required"),
  hue: z.string().regex(/^#[0-9A-Fa-f]{6}$/, "Must be a valid hex colour"),
  isPublic: z.boolean(),
  description: z.string().max(1024),
  website: z.string().url("Must be a valid URL"),
  applicationStartDate: z.string().min(1, "Required"),
  applicationEndDate: z.string().min(1, "Required"),
  applicationUrl: z.string().url("Must be a valid URL"),
});

type FormValues = z.infer<typeof schema>;

type Props = {
  varsityId?: string;
  defaultValues?: Partial<FormValues>;
};

export default function UniversityForm({ varsityId, defaultValues }: Props) {
  const router = useRouter();
  const isEditing = !!varsityId;

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      isPublic: true,
      hue: "#000000",
      description: "",
      ...defaultValues,
    },
  });

  const create = api.adminVarsities.create.useMutation({
    onSuccess: ({ varsityId: id }) => {
      toast.success("University created");
      router.push(`/admin/universities/${id}`);
    },
    onError: () => toast.error("Failed to create university"),
  });

  const update = api.adminVarsities.update.useMutation({
    onSuccess: () => {
      toast.success("University updated");
      router.refresh();
    },
    onError: () => toast.error("Failed to update university"),
  });

  const onSubmit = (values: FormValues) => {
    if (isEditing) {
      update.mutate({ varsityId, ...values });
    } else {
      create.mutate({ ...values, avatar: "", banner: "" });
    }
  };

  const hue = watch("hue");
  const isPublic = watch("isPublic");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="University name" error={errors.name?.message}>
          <Input {...register("name")} placeholder="University of Cape Town" />
        </Field>

        <Field
          label="Alias"
          error={errors.alias?.message}
          hint="Short code shown in URLs, max 10 chars"
        >
          <Input
            {...register("alias")}
            placeholder="UCT"
            className="uppercase"
            onChange={(e) =>
              setValue("alias", e.target.value.toUpperCase(), { shouldValidate: true })
            }
          />
        </Field>

        <Field label="Location" error={errors.location?.message}>
          <Input {...register("location")} placeholder="Cape Town, Western Cape" />
        </Field>

        <Field label="Website" error={errors.website?.message}>
          <Input {...register("website")} placeholder="https://uct.ac.za" type="url" />
        </Field>

        <Field label="Application start date" error={errors.applicationStartDate?.message}>
          <Input {...register("applicationStartDate")} type="date" />
        </Field>

        <Field label="Application end date" error={errors.applicationEndDate?.message}>
          <Input {...register("applicationEndDate")} type="date" />
        </Field>

        <Field label="Application URL" error={errors.applicationUrl?.message}>
          <Input
            {...register("applicationUrl")}
            placeholder="https://uct.ac.za/apply"
            type="url"
          />
        </Field>

        <Field
          label="Brand colour"
          error={errors.hue?.message}
          hint="Used for university card accent"
        >
          <div className="flex items-center gap-3">
            <input
              type="color"
              value={hue}
              onChange={(e) => setValue("hue", e.target.value, { shouldValidate: true })}
              className="h-9 w-12 cursor-pointer rounded border"
            />
            <Input {...register("hue")} className="font-mono uppercase" />
          </div>
        </Field>
      </div>

      <Field label="Description" error={errors.description?.message}>
        <Textarea
          {...register("description")}
          rows={4}
          placeholder="Brief overview of the university…"
          className="resize-none"
        />
      </Field>

      <div className="flex items-center gap-2">
        <Checkbox
          id="isPublic"
          checked={isPublic}
          onCheckedChange={(v) => setValue("isPublic", !!v)}
        />
        <Label htmlFor="isPublic" className="cursor-pointer">
          State-owned (public) university
        </Label>
      </div>

      <div className="rounded-md border border-dashed p-4 opacity-50">
        <p className="text-muted-foreground text-sm font-medium">Avatar &amp; Banner images</p>
        <p className="text-muted-foreground mt-1 text-xs">
          Image upload will be enabled in a future update.
        </p>
      </div>

      <div className="flex gap-3">
        <Button type="submit" disabled={isSubmitting || create.isPending || update.isPending}>
          {isSubmitting || create.isPending || update.isPending
            ? isEditing
              ? "Saving…"
              : "Creating…"
            : isEditing
              ? "Save changes"
              : "Create university"}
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
  hint,
  children,
}: {
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label>{label}</Label>
      {children}
      {hint && <p className="text-muted-foreground text-xs">{hint}</p>}
      {error && <p className="text-destructive text-xs">{error}</p>}
    </div>
  );
}
