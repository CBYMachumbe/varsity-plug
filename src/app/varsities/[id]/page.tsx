"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, CloudDownload } from "lucide-react";
import { api } from "@/trpc/react";
import {
  VarsityPageBanner,
  VarsityPageHeader,
} from "../_components/VarsityPageHeader";
import { VarsityPageSkeleton } from "../_components/VarsityPageSkeleton";
import { CourseCard } from "../_components/course-card";

export default function UniversityPage() {
  const params = useParams();

  const { data: varsity, isLoading } = api.faculty.getVarsityByAlias.useQuery({
    alias: params.id as string,
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredCourses = varsity?.courses.filter(
    (course) =>
      course.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (filter === "All" || course.faculty.name === filter),
  );

  const varsityCoursesFaculties = varsity?.courses.map(
    (course) => course.faculty.name,
  );

  const faculties = ["All", ...new Set(varsityCoursesFaculties)];

  // todo: apply hue to score of the course the user qualifies for

  return isLoading ? (
    <VarsityPageSkeleton />
  ) : (
    <div className="flex flex-col md:mx-10">
      <VarsityPageBanner hue={varsity?.hue} />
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
                    <CourseCard
                      key={course.courseId}
                      varsityHue={varsity?.hue}
                      course={course}
                    />
                  ))}
                </div>
                {filteredCourses?.length === 0 &&
                  varsity?.courses.length !== 0 && (
                    <p className="mt-4 text-center text-muted-foreground">
                      No courses found matching your criteria.
                    </p>
                  )}
                {varsity?.courses.length === 0 && (
                  <div className="mt-4 flex flex-col items-center justify-center text-center text-muted-foreground">
                    <CloudDownload className="mb-2 size-36" />
                    <p className="text-lg font-bold">Courses coming soon</p>
                  </div>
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
                  Admissions information for {varsity?.name} will be available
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
                  Information about campus facilities at {varsity?.name} will be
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
