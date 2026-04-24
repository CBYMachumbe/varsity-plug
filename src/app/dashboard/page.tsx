"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookOpen, GraduationCap } from "lucide-react";
import { SubjectsPlaceholder } from "./_components/subjects-mapper-alert";
import { useSession } from "next-auth/react";
import { QualificationTabs } from "./_components/qualification-tabs";
import { APSScoreCard } from "./_components/aps-score-card";
import { api } from "@/trpc/react";
import { OnboardingDialog } from "@/components/onboarding";
import { SubjectsMapperDialog } from "./_components/subjects-mapper-dialog";
import { DeadlineRemindersCard } from "./_components/deadline-reminders-card";
import { RenewalBanner } from "./_components/renewal-banner";

export default function DashboardPage() {
  const session = useSession();
  const { data: learnerGrades } = api.leanerGrade.getLearnerGrades.useQuery();

  return (
    <div className="container mx-auto px-2 py-10">
      <RenewalBanner />
      <div className="flex justify-between">
        <h1 className="mb-6 text-3xl font-bold">
          Welcome, {session.data?.user?.name}
        </h1>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <APSScoreCard />
        <Card className="">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardTitle>Your Grades</CardTitle>
              <CardDescription>Individual subject performance</CardDescription>
            </div>
            <SubjectsMapperDialog mapperLabel="Edit Subjects" />
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {learnerGrades?.map((grade) => (
                <li
                  key={grade?.subjectId}
                  className="flex items-center justify-between"
                >
                  <span>{grade.subject?.label}</span>
                  <Badge
                    className={
                      Number(grade.mark ?? 0) >= 80 ? "bg-primary/20" : ""
                    }
                    variant={
                      Number(grade.mark ?? 0) >= 80 ? "secondary" : "outline"
                    }
                  >
                    {Number(grade.mark ?? 0)}%
                  </Badge>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <SubjectsPlaceholder
        hasSubjects={!!learnerGrades && learnerGrades.length > 0}
      />

      <QualificationTabs />
      <div className="mt-6">
        <DeadlineRemindersCard />
      </div>

      <OnboardingDialog />
    </div>
  );
}
