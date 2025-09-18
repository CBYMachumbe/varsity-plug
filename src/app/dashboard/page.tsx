"use client";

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
import { BookOpen, GraduationCap, Sparkles } from "lucide-react";
import { SubjectsMapper } from "./_components/subjects-mapper";
import { SubjectsPlaceholder } from "./_components/subjects-mapper-alert";
import { useSession } from "next-auth/react";
import { QualificationTabs } from "./_components/qualification-tabs";
// import { api } from "@/trpc/react";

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
  const session = useSession();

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
            <SubjectsMapper mapperLabel="Edit Subjects" />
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

      <SubjectsPlaceholder mapped={false} />
      <QualificationTabs />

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
