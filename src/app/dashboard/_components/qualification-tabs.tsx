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
import { UpgradeModal } from "@/components/upgrade-modal";
import { type RouterOutputs } from "@/trpc/react";
import { api } from "@/trpc/react";
import {
  GraduationCap,
  CheckCircle,
  CircleMinus,
  Bookmark,
  Download,
  Lock,
  Sparkles,
} from "lucide-react";

type ComputeOutput = RouterOutputs["compute"]["compute"];
type Course = ComputeOutput["eligible"][number];
type IneligibleCourse = ComputeOutput["ineligible"][number];
type Varsity = Course["varsity"];

export const QualificationTabs = () => {
  const { data, isLoading } = api.compute.compute.useQuery();

  const eligible = data?.eligible ?? [];
  const ineligible = data?.ineligible ?? [];
  const totalEligible = data?.totalEligible ?? 0;
  const isPremium = data?.isPremium ?? false;
  const hiddenCount = totalEligible - eligible.length;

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
            {isPremium ? (
              <Button
                variant="outline"
                size="sm"
                className="ml-auto"
                onClick={() => window.open("/api/export/report", "_blank")}
              >
                <Download className="mr-2 size-4" /> Download report
              </Button>
            ) : (
              <UpgradeModal
                trigger={
                  <Button
                    variant="outline"
                    size="sm"
                    className="ml-auto"
                    title="Premium feature"
                  >
                    <Lock className="mr-2 size-4" /> Download report
                  </Button>
                }
              />
            )}
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="eligible" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="eligible">
                  <CheckCircle className="mr-2 size-4 text-green-500" />
                  Eligible ({eligible.length}
                  {!isPremium && totalEligible > eligible.length
                    ? `/${totalEligible}`
                    : ""}
                  )
                </TabsTrigger>
                <TabsTrigger value="ineligible">
                  {isPremium ? (
                    <CircleMinus className="mr-2 size-4 text-muted-foreground" />
                  ) : (
                    <Lock className="mr-2 size-4 text-muted-foreground" />
                  )}
                  Not Yet Eligible{isPremium ? ` (${ineligible.length})` : ""}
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
                  <>
                    <div className="grid gap-3 md:grid-cols-2">
                      {eligible.map((course) => (
                        <CourseCard
                          key={course.courseId}
                          course={course}
                          eligible
                          isPremium={isPremium}
                        />
                      ))}
                    </div>

                    {!isPremium && hiddenCount > 0 && (
                      <>
                        <div className="relative mt-3">
                          <div className="pointer-events-none grid select-none gap-3 blur-sm md:grid-cols-2">
                            {Array.from({ length: Math.min(hiddenCount, 2) }).map((_, i) => (
                              <GhostCourseCard key={i} />
                            ))}
                          </div>
                          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
                        </div>
                        <PremiumBanner hiddenCount={hiddenCount} />
                      </>
                    )}
                  </>
                )}
              </TabsContent>

              <TabsContent value="ineligible" className="mt-6">
                {isLoading ? (
                  <CoursesSkeleton />
                ) : !isPremium ? (
                  <LockedTab />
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
                        isPremium={isPremium}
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
            <CardDescription>
              Based on your APS score
              {!isPremium && totalEligible > eligible.length && (
                <span className="ml-2 text-amber-600 dark:text-amber-400">
                  · showing partial results
                </span>
              )}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <VarsitiesSkeleton />
            ) : eligibleVarsities.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No varsities found. Update your preferences to see results.
              </p>
            ) : (
              <>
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

                {!isPremium && hiddenCount > 0 && (
                  <PremiumBanner hiddenCount={hiddenCount} />
                )}
              </>
            )}
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
};

const PremiumBanner = ({ hiddenCount }: { hiddenCount: number }) => (
  <div className="mt-4 flex flex-col items-center gap-3 rounded-lg border border-amber-200 bg-amber-50 px-6 py-5 text-center dark:border-amber-900/50 dark:bg-amber-950/20">
    <div className="flex size-10 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-900/40">
      <Lock className="size-5 text-amber-600 dark:text-amber-400" />
    </div>
    <div>
      <p className="font-semibold text-amber-900 dark:text-amber-200">
        {hiddenCount} more eligible course{hiddenCount !== 1 ? "s" : ""} hidden
      </p>
      <p className="mt-1 text-sm text-amber-700 dark:text-amber-400">
        Upgrade to Premium to see all your matches, fit scores, and which
        courses you&apos;re closest to qualifying for.
      </p>
    </div>
    <UpgradeModal
      trigger={
        <Button
          size="sm"
          className="bg-amber-600 text-white hover:bg-amber-700 dark:bg-amber-500 dark:hover:bg-amber-400"
        >
          <Sparkles className="mr-2 size-4" />
          Unlock all results — R79/year
        </Button>
      }
    />
  </div>
);

const LockedTab = () => (
  <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed py-10 text-center">
    <div className="flex size-12 items-center justify-center rounded-full bg-muted">
      <Lock className="size-5 text-muted-foreground" />
    </div>
    <div>
      <p className="font-medium">Premium only</p>
      <p className="mt-1 max-w-xs text-sm text-muted-foreground">
        See which courses you&apos;re close to qualifying for and what grades
        you need to improve.
      </p>
    </div>
    <UpgradeModal
      trigger={
        <Button size="sm" variant="outline">
          <Sparkles className="mr-2 size-4" />
          Upgrade for R79/year
        </Button>
      }
    />
  </div>
);

type CourseCardProps = { course: Course | IneligibleCourse; eligible: boolean; isPremium: boolean };

const CourseCard = ({ course, eligible, isPremium }: CourseCardProps) => {
  const fitScore = "fitScore" in course ? (course.fitScore as number) : null;

  return (
    <div
      className={`rounded-lg border border-border p-4 ${
        eligible ? "" : "border-border bg-muted/30"
      }`}
    >
      <div className="mb-2 flex items-start justify-between gap-2">
        <p className="font-medium leading-tight">{course.name}</p>
        <div className="flex shrink-0 items-center gap-1.5">
          {isPremium && fitScore !== null && (
            <Badge
              variant="outline"
              className="border-green-200 bg-green-50 text-xs text-green-700 dark:border-green-900 dark:bg-green-950/30 dark:text-green-400"
            >
              {fitScore}% fit
            </Badge>
          )}
          <Badge variant={eligible ? "default" : "secondary"}>
            NQF {course.nqfLevel}
          </Badge>
        </div>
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
};

const GhostCourseCard = () => (
  <div className="rounded-lg border border-border p-4">
    <div className="mb-2 flex items-start justify-between gap-2">
      <div className="h-4 w-48 rounded bg-muted" />
      <div className="h-5 w-16 rounded-full bg-muted" />
    </div>
    <div className="mb-3 h-3 w-36 rounded bg-muted" />
    <div className="flex gap-2">
      <div className="h-5 w-20 rounded-full bg-muted" />
      <div className="h-5 w-12 rounded-full bg-muted" />
      <div className="h-5 w-16 rounded-full bg-muted" />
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
