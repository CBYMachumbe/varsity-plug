"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
import {
  GraduationCap,
  CheckCircle,
  CircleMinus,
  Bookmark,
  Download,
} from "lucide-react";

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
          <CardHeader className="mb-4 flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardTitle>Courses You Might Be Interested In</CardTitle>
              <CardDescription>
                Based on your APS score and grades
              </CardDescription>
            </div>
            <Button variant="outline" size="sm" className="ml-auto">
              <Download className="mr-2 size-4" /> Download report
            </Button>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="eligible" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="eligible">
                  <CheckCircle className="mr-2 size-4 text-green-500" />
                  Eligible ({eligible.length})
                </TabsTrigger>
                <TabsTrigger value="ineligible">
                  <CircleMinus className="mr-2 size-4 text-muted-foreground" />
                  Not Yet Eligible ({ineligible.length})
                </TabsTrigger>
                <TabsTrigger value="bookmarked">
                  <Bookmark className="mr-2 size-4" /> Bookmarked
                </TabsTrigger>
              </TabsList>

              <TabsContent value="eligible" className="mt-6">
                {isLoading ? (
                  <CoursesSkeleton />
                ) : eligible.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    No eligible courses found. Update your preferences to see
                    results.
                  </p>
                ) : (
                  <div className="grid gap-3 md:grid-cols-2">
                    {eligible.map((course) => (
                      <CourseCard
                        key={course.courseId}
                        course={course}
                        eligible
                      />
                    ))}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="ineligible" className="mt-6">
                {isLoading ? (
                  <CoursesSkeleton />
                ) : ineligible.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    No ineligible courses found. Keep working on your grades!
                  </p>
                ) : (
                  <div className="grid gap-3 md:grid-cols-2">
                    {ineligible.map((course) => (
                      <CourseCard
                        key={course.courseId}
                        course={course}
                        eligible={false}
                      />
                    ))}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="bookmarked" className="mt-6">
                <p className="text-sm text-muted-foreground">
                  No bookmarked courses yet. Bookmark courses to save them for
                  later.
                </p>
              </TabsContent>
            </Tabs>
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
    className={`rounded-lg border border-border p-4 ${
      eligible ? "" : "border-border bg-muted/30"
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
      <p className="text-xs uppercase text-muted-foreground">{varsity.alias}</p>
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
