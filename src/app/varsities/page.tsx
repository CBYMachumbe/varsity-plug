import { api } from "@/trpc/server";
import { VarsitySearchBar } from "./_components/varsity-search-bar";
import { VarsityCard } from "@/components/varsity";

export default async function UniversitiesPage() {
  const universities = await api.faculty.getAllVarsities();

  return (
    <div className="container px-2 py-10 md:mx-auto">
      <h1 className="mb-6 text-center text-3xl font-bold">
        Varsities & Colleges
      </h1>
      <VarsitySearchBar universities={universities} />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-3">
        {universities?.map((uni) => (
          <VarsityCard key={uni.varsityId} varsity={uni} />
        ))}
      </div>
      {universities?.length === 0 && (
        <p className="mt-10 text-center text-muted-foreground">
          No universities found matching your criteria.
        </p>
      )}
    </div>
  );
}
