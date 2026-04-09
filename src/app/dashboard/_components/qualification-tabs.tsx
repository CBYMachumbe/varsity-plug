"use client";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { type RouterOutputs } from "@/trpc/react";
import { api } from "@/trpc/react";
import { CheckCircle, GraduationCap, XCircle } from "lucide-react";

type ComputeOutput = RouterOutputs["compute"]["compute"];
type Course = ComputeOutput["eligible"][number];
type Varsity = Course["varsity"];

export const QualificationTabs = () => {
  const { data, isLoading } = api.compute.compute.useQuery();

  const eligible = data?.eligible ?? [];
  const ineligible = data?.ineligible ?? [];

  const eligibleVarsities = Array.from(
    new Map(eligible.map((c) => [c.varsity.varsityId, c.varsity])).values(),
  );

  return (
    <Tabs defaultValue="courses" className="mt-6">
      <TabsList>
        <TabsTrigger value="courses">Courses</TabsTrigger>
        <TabsTrigger value="varsities">Varsities</TabsTrigger>
      </TabsList>

      <TabsContent value="courses">
        <Card>
          <CardHeader>
            <CardTitle>Courses You Might Be Interested In</CardTitle>
            <CardDescription>Based on your APS score and grades</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {isLoading ? (
              <CoursesSkeleton />
            ) : eligible.length === 0 && ineligible.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No courses found. Update your preferences to see results.
              </p>
            ) : (
              <>
                {eligible.length > 0 && (
                  <section>
                    <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-green-600 dark:text-green-400">
                      <CheckCircle className="size-4" />
                      Eligible ({eligible.length})
                    </h3>
                    <div className="grid gap-3 md:grid-cols-2">
                      {eligible.map((course) => (
                        <CourseCard key={course.courseId} course={course} eligible />
                      ))}
                    </div>
                  </section>
                )}
                {ineligible.length > 0 && (
                  <section>
                    <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                      <XCircle className="size-4" />
                      Not Yet Eligible ({ineligible.length})
                    </h3>
                    <div className="grid gap-3 md:grid-cols-2">
                      {ineligible.map((course) => (
                        <CourseCard
                          key={course.courseId}
                          course={course}
                          eligible={false}
                        />
                      ))}
                    </div>
                  </section>
                )}
              </>
            )}
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="varsities">
        <Card>
          <CardHeader>
            <CardTitle>Varsities You Qualify For</CardTitle>
            <CardDescription>Based on your APS score</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <VarsitiesSkeleton />
            ) : eligibleVarsities.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No varsities found. Update your preferences to see results.
              </p>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {eligibleVarsities.map((varsity) => (
                  <VarsityCard
                    key={varsity.varsityId}
                    varsity={varsity}
                    courseCount={
                      eligible.filter((c) => c.varsityId === varsity.varsityId)
                        .length
                    }
                  />
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
};

type CourseCardProps = { course: Course; eligible: boolean };

const CourseCard = ({ course, eligible }: CourseCardProps) => (
  <div
    className={`rounded-lg border p-4 ${
      eligible
        ? "border-green-200 bg-green-50/50 dark:border-green-900 dark:bg-green-950/20"
        : "border-border bg-muted/30"
    }`}
  >
    <div className="mb-2 flex items-start justify-between gap-2">
      <p className="font-medium leading-tight">{course.name}</p>
      <Badge variant={eligible ? "default" : "secondary"} className="shrink-0">
        NQF {course.nqfLevel}
      </Badge>
    </div>
    <p className="mb-3 text-sm text-muted-foreground">
      {course.varsity.name} &middot; {course.faculty.name}
    </p>
    <div className="flex flex-wrap gap-2">
      <Badge variant="outline" className="text-xs">
        {course.programType}
      </Badge>
      <Badge variant="outline" className="text-xs">
        {course.yearsOfStudy} yr{course.yearsOfStudy !== 1 ? "s" : ""}
      </Badge>
      <Badge variant="outline" className="text-xs">
        APS {course.minimumAPS}+
      </Badge>
    </div>
  </div>
);

type VarsityCardProps = { varsity: Varsity; courseCount: number };

const VarsityCard = ({ varsity, courseCount }: VarsityCardProps) => (
  <div
    className="flex items-center gap-3 rounded-lg border p-4"
    style={{ borderLeftColor: varsity.hue, borderLeftWidth: 4 }}
  >
    {varsity.avatar ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={varsity.avatar}
        alt={varsity.name}
        className="size-10 rounded-full object-cover"
      />
    ) : (
      <div
        className="flex size-10 shrink-0 items-center justify-center rounded-full text-white"
        style={{ backgroundColor: varsity.hue }}
      >
        <GraduationCap className="size-5" />
      </div>
    )}
    <div className="min-w-0">
      <p className="truncate font-medium">{varsity.name}</p>
      <p className="text-xs text-muted-foreground uppercase">{varsity.alias}</p>
      <p className="mt-0.5 text-xs text-muted-foreground">
        {courseCount} eligible course{courseCount !== 1 ? "s" : ""}
      </p>
    </div>
  </div>
);

const CoursesSkeleton = () => (
  <div className="space-y-6">
    <div className="space-y-3">
      <Skeleton className="h-4 w-32" />
      <div className="grid gap-3 md:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-24 rounded-lg" />
        ))}
      </div>
    </div>
  </div>
);

const VarsitiesSkeleton = () => (
  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
    {Array.from({ length: 6 }).map((_, i) => (
      <Skeleton key={i} className="h-20 rounded-lg" />
    ))}
  </div>
);
