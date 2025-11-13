import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { School, Search } from "lucide-react";
import { api } from "@/trpc/server";
import { VarsitySearchBar } from "./_components/varsity-search-bar";

export default async function UniversitiesPage() {
  const universities = await api.varsity.getAllVarsities();

  console.log(universities.map((u) => u.hue));

  return (
    <div className="container px-2 py-10 md:mx-auto">
      <h1 className="mb-6 text-center text-3xl font-bold">
        Varsities & Colleges
      </h1>
      <VarsitySearchBar universities={universities} />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-3">
        {universities?.map((uni) => (
          <Link href={`/varsities/${uni.alias}`} key={uni.varsityId}>
            <Card className="border transition-shadow duration-200 hover:shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <School className="mr-2" />
                  {uni.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{uni.location}</p>
                <p className="text-sm text-muted-foreground">{uni.type}</p>
              </CardContent>
            </Card>
          </Link>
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
