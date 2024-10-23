"use client";

import { useState } from "react";
import Link from "next/link";
import { Input } from "@/app/components/ui/input";
import { Button } from "@/app/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";
import { School, Search } from "lucide-react";

// This would typically come from an API or database
const universities = [
  {
    id: 1,
    name: "University of Example",
    location: "Example City",
    type: "Public",
  },
  {
    id: 2,
    name: "Sample State University",
    location: "Sample Town",
    type: "Public",
  },
  {
    id: 3,
    name: "Private College of Arts",
    location: "Artsville",
    type: "Private",
  },
  { id: 4, name: "Tech Institute", location: "Techno City", type: "Private" },
  {
    id: 5,
    name: "Liberal Arts College",
    location: "Freedom Town",
    type: "Private",
  },
];

export default function UniversitiesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredUniversities = universities.filter(
    (uni) =>
      (uni.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        uni.location.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (filter === "All" || uni.type === filter),
  );

  return (
    <div className="container px-2 py-10 md:mx-auto">
      <h1 className="mb-6 text-center text-3xl font-bold">
        Varsities & Colleges
      </h1>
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
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-3">
        {filteredUniversities.map((uni) => (
          <Link href={`/varsities/${uni.id}`} key={uni.id}>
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
      {filteredUniversities.length === 0 && (
        <p className="mt-10 text-center text-muted-foreground">
          No universities found matching your criteria.
        </p>
      )}
    </div>
  );
}
