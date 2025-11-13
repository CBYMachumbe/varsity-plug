"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { AppRouter } from "@/server/api/root";
import { inferRouterOutputs } from "@trpc/server";
import { UseTRPCQueryResult } from "@trpc/react-query/shared";

import { Button } from "@/components/ui/button";

type VarsitySearchBarProps = {
  universities?: inferRouterOutputs<AppRouter>["varsity"]["getAllVarsities"];
};

export const VarsitySearchBar = ({ universities }: VarsitySearchBarProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredUniversities = universities?.filter(
    (uni) =>
      (uni.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        uni.location.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (filter === "All" || uni.type === filter),
  );

  return (
    <>
      <div className="mb-6 flex flex-col items-center justify-between space-y-4 md:flex-row md:space-x-4 md:space-y-0">
        <div className="relative w-full md:w-1/2">
          <Search className="absolute left-2 top-1/2 -translate-y-1/2 transform text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search universities..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex space-x-2">
          {["All", "Public", "Private"].map((type) => (
            <Button
              key={type}
              variant={filter === type ? "default" : "outline"}
              onClick={() => setFilter(type)}
            >
              {type}
            </Button>
          ))}
        </div>
      </div>
    </>
  );
};
