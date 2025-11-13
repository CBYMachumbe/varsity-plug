"use client";

import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, BookOpen } from "lucide-react";
import { api } from "@/trpc/react";
import clsx from "clsx";
import {
  VarsityPageBanner,
  VarsityPageHeader,
} from "../_components/VarsityPageHeader";

const universities = [
  {
    id: 1,
    name: "University of Example",
    location: "Example City",
    type: "Public",
    description:
      "Discover your passion and shape your future at [University Name]. Our innovative programs in engineering, business, and the arts, taught by world-renowned faculty, will equip you for success. Enjoy a vibrant campus life with over 100 student organizations, state-of-the-art facilities, and a prime location in the heart of [City]. Our dedicated advisors and counselors will support you every step of the way, and our financial aid office offers a variety of scholarships and grants to help you achieve your goals.",
    bannerImage: "",
    icon: "",
    applicationStart: "2023-09-01",
    applicationEnd: "2024-03-31",
    courses: [
      {
        id: 1,
        name: "Bachelor of Science in Computer Science",
        faculty: "Science",
      },
      { id: 2, name: "Bachelor of Arts in Literature", faculty: "Arts" },
      { id: 3, name: "Master of Business Administration", faculty: "Business" },
      {
        id: 4,
        name: "Bachelor of Engineering in Electrical Engineering",
        faculty: "Engineering",
      },
      { id: 5, name: "Bachelor of Medicine", faculty: "Medicine" },
    ],
  },
  // ... other universities
];

export default function UniversityPage() {
  const params = useParams();
  const universityId = 1;
  const university = universities.find((u) => u.id === universityId);

  const { data: varsity } = api.varsity.getVarsityByAlias.useQuery({
    alias: params.id as string,
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("All");

  if (!varsity) {
    return (
      <div className="container mx-auto py-10 text-center">
        University not found
      </div>
    );
  }

  const varsityType = varsity.isPublic ? "Public" : "Private";
  const varsityHue = varsity?.hue;

  const bannerClasses = clsx(
    `absolute inset-0 bg-opacity-50 bg-gradient-to-t from-background from-10% dark:from-green md:rounded-md`,
    varsity.hue
      ? `to-[${varsityHue}] dark:to-[${varsityHue}]`
      : "to-primary dark:to-primary",
  );

  const filteredCourses = university?.courses.filter(
    (course) =>
      course.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (filter === "All" || course.faculty === filter),
  );

  const faculties = [
    "All",
    ...new Set(university?.courses.map((course) => course.faculty)),
  ];

  return (
    <div className="flex flex-col md:mx-10">
      <VarsityPageBanner hue={varsityHue} />
      <div className="container mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <VarsityPageHeader varsity={varsity} />

        <Tabs defaultValue="courses" className="mt-6">
          <TabsList>
            <TabsTrigger value="courses">Courses</TabsTrigger>
            <TabsTrigger value="admissions">Admissions</TabsTrigger>
            <TabsTrigger value="facilities">Facilities</TabsTrigger>
          </TabsList>
          <TabsContent value="courses">
            <Card className="">
              <CardHeader>
                <CardTitle>Courses Offered</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-6 flex flex-col items-center justify-between space-y-4 md:flex-row md:space-x-4 md:space-y-0">
                  <div className="relative w-full md:w-1/2">
                    <Search className="absolute left-2 top-1/2 -translate-y-1/2 transform text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="Search courses..."
                      className="pl-10"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {faculties.map((faculty) => (
                      <Button
                        key={faculty}
                        variant={filter === faculty ? "default" : "outline"}
                        onClick={() => setFilter(faculty)}
                        size="sm"
                      >
                        {faculty}
                      </Button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {filteredCourses?.map((course) => (
                    <Card className="border" key={course.id}>
                      <CardContent className="p-4">
                        <h3 className="flex items-center font-semibold">
                          <BookOpen className="mr-2" />
                          {course.name}
                        </h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {course.faculty}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                {filteredCourses?.length === 0 && (
                  <p className="mt-4 text-center text-muted-foreground">
                    No courses found matching your criteria.
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="admissions">
            <Card>
              <CardHeader>
                <CardTitle>Admissions Information</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Admissions information for {varsity.name} will be available
                  soon.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="facilities">
            <Card>
              <CardHeader>
                <CardTitle>Campus Facilities</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Information about campus facilities at {varsity.name} will be
                  available soon.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
