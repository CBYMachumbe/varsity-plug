"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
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
  Search,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

type ComputeOutput = RouterOutputs["compute"]["compute"];
type Course = ComputeOutput["eligible"][number];
type IneligibleCourse = ComputeOutput["ineligible"][number];
type Varsity = Course["varsity"];

const COURSES_PAGE_SIZE = 12;
const VARSITIES_PAGE_SIZE = 9;

function paginate<T>(items: T[], page: number, size: number): T[] {
  return items.slice(page * size, (page + 1) * size);
}

function filterCourses(courses: (Course | IneligibleCourse)[], query: string) {
  if (!query.trim()) return courses;
  const q = query.toLowerCase();
  return courses.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.varsity.name.toLowerCase().includes(q) ||
      c.faculty.name.toLowerCase().includes(q),
  );
}

function filterVarsities(varsities: Varsity[], query: string) {
  if (!query.trim()) return varsities;
  const q = query.toLowerCase();
  return varsities.filter(
    (v) =>
      v.name.toLowerCase().includes(q) ||
      (v.alias?.toLowerCase().includes(q) ?? false),
  );
}

export const QualificationTabs = () => {
  const { data, isLoading } = api.compute.compute.useQuery();

  const [coursesSearch, setCoursesSearch] = useState("");
  const [varsitiesSearch, setVarsitiesSearch] = useState("");
  const [eligiblePage, setEligiblePage] = useState(0);
  const [ineligiblePage, setIneligiblePage] = useState(0);
  const [varsitiesPage, setVarsitiesPage] = useState(0);

  const eligible = data?.eligible ?? [];
  const ineligible = data?.ineligible ?? [];
  const totalEligible = data?.totalEligible ?? 0;
  const isPremium = data?.isPremium ?? false;
  const hiddenCount = totalEligible - eligible.length;

  const eligibleVarsities = Array.from(
    new Map(eligible.map((c) => [c.varsity.varsityId, c.varsity])).values(),
  );

  const filteredEligible = filterCourses(eligible, coursesSearch);
  const filteredIneligible = filterCourses(ineligible, coursesSearch);
  const filteredVarsities = filterVarsities(eligibleVarsities, varsitiesSearch);

  const pagedEligible = paginate(
    filteredEligible,
    eligiblePage,
    COURSES_PAGE_SIZE,
  );
  const pagedIneligible = paginate(
    filteredIneligible,
    ineligiblePage,
    COURSES_PAGE_SIZE,
  );
  const pagedVarsities = paginate(
    filteredVarsities,
    varsitiesPage,
    VARSITIES_PAGE_SIZE,
  );

  const eligibleTotalPages = Math.max(
    1,
    Math.ceil(filteredEligible.length / COURSES_PAGE_SIZE),
  );
  const ineligibleTotalPages = Math.max(
    1,
    Math.ceil(filteredIneligible.length / COURSES_PAGE_SIZE),
  );
  const varsitiesTotalPages = Math.max(
    1,
    Math.ceil(filteredVarsities.length / VARSITIES_PAGE_SIZE),
  );

  const handleCoursesSearch = (q: string) => {
    setCoursesSearch(q);
    setEligiblePage(0);
    setIneligiblePage(0);
  };

  const handleVarsitiesSearch = (q: string) => {
    setVarsitiesSearch(q);
    setVarsitiesPage(0);
  };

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
                  Eligible (
                  {coursesSearch ? filteredEligible.length : eligible.length}
                  {!isPremium &&
                  !coursesSearch &&
                  totalEligible > eligible.length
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
                  Not Yet Eligible
                  {isPremium
                    ? ` (${coursesSearch ? filteredIneligible.length : ineligible.length})`
                    : ""}
                </TabsTrigger>
                <TabsTrigger value="bookmarked">
                  <Bookmark className="mr-2 size-4" /> Bookmarked
                </TabsTrigger>
              </TabsList>

              <div className="relative mt-4">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search by course, varsity, or faculty..."
                  value={coursesSearch}
                  onChange={(e) => handleCoursesSearch(e.target.value)}
                  className="pl-9"
                />
              </div>

              <TabsContent value="eligible" className="mt-4">
                {isLoading ? (
                  <CoursesSkeleton />
                ) : eligible.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    No eligible courses found. Update your preferences to see
                    results.
                  </p>
                ) : filteredEligible.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    No courses match &quot;{coursesSearch}&quot;.
                  </p>
                ) : (
                  <>
                    <div className="grid gap-3 md:grid-cols-2">
                      {pagedEligible.map((course) => (
                        <CourseCard
                          key={course.courseId}
                          course={course}
                          eligible
                          isPremium={isPremium}
                        />
                      ))}
                    </div>

                    {eligibleTotalPages > 1 && (
                      <PaginationControls
                        page={eligiblePage}
                        totalPages={eligibleTotalPages}
                        onPageChange={setEligiblePage}
                      />
                    )}

                    {!isPremium && hiddenCount > 0 && (
                      <>
                        <div className="relative mt-3">
                          <div className="pointer-events-none grid select-none gap-3 blur-sm md:grid-cols-2">
                            {Array.from({
                              length: Math.min(hiddenCount, 2),
                            }).map((_, i) => (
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

              <TabsContent value="ineligible" className="mt-4">
                {isLoading ? (
                  <CoursesSkeleton />
                ) : !isPremium ? (
                  <LockedTab />
                ) : ineligible.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    No ineligible courses found. Keep working on your grades!
                  </p>
                ) : filteredIneligible.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    No courses match &quot;{coursesSearch}&quot;.
                  </p>
                ) : (
                  <>
                    <div className="grid gap-3 md:grid-cols-2">
                      {pagedIneligible.map((course) => (
                        <CourseCard
                          key={course.courseId}
                          course={course}
                          eligible={false}
                          isPremium={isPremium}
                        />
                      ))}
                    </div>
                    {ineligibleTotalPages > 1 && (
                      <PaginationControls
                        page={ineligiblePage}
                        totalPages={ineligibleTotalPages}
                        onPageChange={setIneligiblePage}
                      />
                    )}
                  </>
                )}
              </TabsContent>

              <TabsContent value="bookmarked" className="mt-4">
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
                <div className="relative mb-4">
                  <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search varsities..."
                    value={varsitiesSearch}
                    onChange={(e) => handleVarsitiesSearch(e.target.value)}
                    className="pl-9"
                  />
                </div>

                {filteredVarsities.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    No varsities match &quot;{varsitiesSearch}&quot;.
                  </p>
                ) : (
                  <>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {pagedVarsities.map((varsity) => (
                        <VarsityCard
                          key={varsity.varsityId}
                          varsity={varsity}
                          courseCount={
                            eligible.filter(
                              (c) => c.varsityId === varsity.varsityId,
                            ).length
                          }
                        />
                      ))}
                    </div>

                    {varsitiesTotalPages > 1 && (
                      <PaginationControls
                        page={varsitiesPage}
                        totalPages={varsitiesTotalPages}
                        onPageChange={setVarsitiesPage}
                      />
                    )}
                  </>
                )}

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

type PaginationControlsProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

const PaginationControls = ({
  page,
  totalPages,
  onPageChange,
}: PaginationControlsProps) => (
  <div className="mt-4 flex items-center justify-between">
    <p className="text-sm text-muted-foreground">
      Page {page + 1} of {totalPages}
    </p>
    <div className="flex gap-2">
      <Button
        variant="outline"
        size="sm"
        disabled={page === 0}
        onClick={() => onPageChange(page - 1)}
      >
        <ChevronLeft className="mr-1 size-4" />
        Previous
      </Button>
      <Button
        variant="outline"
        size="sm"
        disabled={page >= totalPages - 1}
        onClick={() => onPageChange(page + 1)}
      >
        Next
        <ChevronRight className="ml-1 size-4" />
      </Button>
    </div>
  </div>
);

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
          Unlock all results — R{process.env.NEXT_PUBLIC_PREMIUM_PRICE_ZAR}/year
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
          Upgrade for R{process.env.NEXT_PUBLIC_PREMIUM_PRICE_ZAR}/year
        </Button>
      }
    />
  </div>
);

type CourseCardProps = {
  course: Course | IneligibleCourse;
  eligible: boolean;
  isPremium: boolean;
};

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
    <Avatar
      className={`size-10 rounded-full border-4 border-[${varsity?.hue}] mr-2 text-[8px]`}
    >
      <AvatarImage src={varsity?.avatar} />
      <AvatarFallback>{varsity?.alias.toUpperCase()}</AvatarFallback>
    </Avatar>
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
