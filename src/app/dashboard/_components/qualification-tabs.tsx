"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { School, BookOpen, Search } from "lucide-react";

const studentData = {
  name: "John Doe",
  apsScore: 32,
  maxApsScore: 42,
  grades: [
    { subject: "English", grade: 62 },
    { subject: "Mathematics", grade: 72 },
    { subject: "Physical Science", grade: 76 },
    { subject: "Life Sciences", grade: 82 },
    { subject: "Geography", grade: 79 },
    { subject: "History", grade: 88 },
  ],
  recommendedvarsities: [
    { id: 1, name: "University of Example", minAps: 30 },
    { id: 2, name: "Sample State University", minAps: 28 },
    { id: 3, name: "Tech Institute", minAps: 32 },
  ],
  recommendedCourses: [
    {
      id: 1,
      name: "Bachelor of Science in Computer Science",
      university: "University of Example",
    },
    {
      id: 2,
      name: "Bachelor of Arts in History",
      university: "Sample State University",
    },
    { id: 3, name: "Bachelor of Engineering", university: "Tech Institute" },
    {
      id: 4,
      name: "Bachelor of Commerce",
      university: "University of Example",
    },
  ],
};

export const QualificationTabs = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCourses = studentData.recommendedCourses.filter(
    (course) =>
      course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.university.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <Tabs defaultValue="varsities" className="mt-6">
      <TabsList>
        <TabsTrigger value="varsities">Varsities</TabsTrigger>
        <TabsTrigger value="courses">Courses</TabsTrigger>
      </TabsList>
      <TabsContent value="varsities">
        <Card className="">
          <CardHeader>
            <CardTitle>Varsities you qualify for</CardTitle>
            <CardDescription>Based on your APS score</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {studentData.recommendedvarsities.map((uni) => (
                <Card className="border" key={uni.id}>
                  <CardContent className="p-4">
                    <h3 className="mb-2 flex items-center font-semibold">
                      <School className="mr-2" />
                      {uni.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Min APS: {uni.minAps}
                    </p>
                    <Button asChild className="mt-2 w-full">
                      <Link href={`/varsities/${uni.id}`}>View Details</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="courses">
        <Card className="">
          <CardHeader>
            <CardTitle>Courses You Might Be Interested In</CardTitle>
            <CardDescription>
              Based on your APS score and grades
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-2 top-1/2 -translate-y-1/2 transform text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search courses or varsities..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {filteredCourses.map((course) => (
                <Card className="border" key={course.id}>
                  <CardContent className="p-4">
                    <h3 className="mb-2 flex items-center font-semibold">
                      <BookOpen className="mr-2" />
                      {course.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {course.university}
                    </p>
                    <Button variant="outline" className="mt-2 w-full">
                      Learn More
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
            {filteredCourses.length === 0 && (
              <p className="mt-4 text-center text-muted-foreground">
                No courses found matching your search.
              </p>
            )}
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
};
