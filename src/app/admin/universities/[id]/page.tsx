import { notFound } from "next/navigation";
import Link from "next/link";
import { api } from "@/trpc/server";
import UniversityForm from "../_components/university-form";

export default async function EditUniversityPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const varsity = await api.adminVarsities.getById({ varsityId: id });

  if (!varsity) notFound();

  const toDateString = (d: Date | string | null | undefined) => {
    if (!d) return "";
    return new Date(d).toISOString().split("T")[0] ?? "";
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-6">
        <Link
          href="/admin/universities"
          className="text-muted-foreground hover:text-foreground mb-2 inline-block text-sm"
        >
          ← Universities
        </Link>
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">{varsity.name}</h1>
          <Link
            href={`/admin/universities/${id}/courses`}
            className="text-primary text-sm underline-offset-4 hover:underline"
          >
            Manage courses →
          </Link>
        </div>
      </div>

      <UniversityForm
        varsityId={id}
        defaultValues={{
          name: varsity.name,
          alias: varsity.alias,
          location: varsity.location,
          hue: varsity.hue,
          isPublic: varsity.isPublic,
          description: varsity.description,
          website: varsity.website,
          applicationStartDate: toDateString(varsity.applicationStartDate),
          applicationEndDate: toDateString(varsity.applicationEndDate),
          applicationUrl: varsity.applicationUrl,
        }}
      />
    </div>
  );
}
