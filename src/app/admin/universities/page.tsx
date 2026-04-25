import { api } from "@/trpc/server";
import Link from "next/link";
import UniversityListClient from "./_components/university-list-client";

export default async function UniversitiesAdminPage() {
  const universities = await api.adminVarsities.getAll();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Universities</h1>
          <p className="text-muted-foreground mt-1 text-sm">
            {universities.length} {universities.length === 1 ? "university" : "universities"}
          </p>
        </div>
        <Link
          href="/admin/universities/new"
          className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-md px-4 py-2 text-sm font-medium"
        >
          Add University
        </Link>
      </div>

      <UniversityListClient universities={universities} />
    </div>
  );
}
