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
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  School,
  BookOpen,
  Search,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import { SubjectsMapper } from "./_components/subjects-mapper";
import { SubjectsPlaceholder } from "./_components/subjects-mapper-alert";
import { useSession } from "next-auth/react";

// Mock data - replace with actual data fetching in a real application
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

export default function DashboardPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isMapperOpen, setIsMapperOpen] = useState(false);
  const session = useSession();

  const openMapper = () => {
    setIsMapperOpen(true);
  };

  const filteredCourses = studentData.recommendedCourses.filter(
    (course) =>
      course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.university.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="container mx-auto px-2 py-10">
      <h1 className="mb-6 text-3xl font-bold">
        Welcome, {session.data?.user?.name}
      </h1>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="relative flex flex-col justify-between">
          <div className="absolute right-0 top-0">
            <Sparkles className="m-8 size-32 text-secondary" />
          </div>
          <CardHeader>
            <CardTitle>Your APS Score</CardTitle>
            <CardDescription>Based on your current grades</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-2 text-5xl font-bold">
              <span className="!text-9xl text-primary">
                {studentData.apsScore}
              </span>{" "}
              /{studentData.maxApsScore}
            </div>
            <Progress
              value={(studentData.apsScore / studentData.maxApsScore) * 100}
              className="w-full"
            />
          </CardContent>
        </Card>

        <Card className="">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardTitle>Your Grades</CardTitle>
              <CardDescription>Individual subject performance</CardDescription>
            </div>
            <SubjectsMapper
              isModalOpen={isMapperOpen}
              setIsModalOpen={setIsMapperOpen}
            />
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {studentData.grades.map((subject) => (
                <li
                  key={subject.subject}
                  className="flex items-center justify-between"
                >
                  <span>{subject.subject}</span>
                  <Badge
                    className={subject.grade >= 80 ? "bg-primary/20" : ""}
                    variant={subject.grade >= 80 ? "secondary" : "outline"}
                  >
                    {subject.grade}%
                  </Badge>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <SubjectsPlaceholder mapped={false} openMapper={openMapper} />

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

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Next Steps</CardTitle>
          <CardDescription>
            Take action to further your education
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4 md:flex-row">
            <Button className="flex-1">
              <GraduationCap className="mr-2" />
              Apply to varsities
            </Button>
            <Button variant="outline" className="flex-1">
              <BookOpen className="mr-2" />
              Explore More Courses
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
