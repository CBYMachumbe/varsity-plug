"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Search,
  CloudDownload,
  Lock,
  LogIn,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { api } from "@/trpc/react";
import {
  VarsityPageBanner,
  VarsityPageHeader,
} from "../_components/VarsityPageHeader";
import { VarsityPageSkeleton } from "../_components/VarsityPageSkeleton";
import { CourseCard } from "../_components/course-card";
import { UpgradeModal } from "@/components/upgrade-modal";

const PAGE_SIZE = 12;
const GHOST_COUNT = 6;

function useDebounce<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

export default function UniversityPage() {
  const params = useParams();
  const { status } = useSession();

  const [searchInput, setSearchInput] = useState("");
  const [facultyId, setFacultyId] = useState<string | undefined>(undefined);
  const [page, setPage] = useState(0);

  const search = useDebounce(searchInput);

  // Reset page when search or faculty filter changes
  useEffect(() => { setPage(0); }, [search, facultyId]);

  const { data: varsity, isLoading: varsityLoading } =
    api.faculty.getVarsityByAlias.useQuery({ alias: params.id as string });

  const {
    data: coursesData,
    isLoading: coursesLoading,
    isFetching: coursesFetching,
  } = api.faculty.getVarsityCourses.useQuery(
    {
      varsityId: varsity?.varsityId ?? "",
      search,
      facultyId,
      page,
      pageSize: PAGE_SIZE,
    },
    { enabled: !!varsity?.varsityId && !varsity.coursesLocked },
  );

  const isAuthenticated = status === "authenticated";
  const coursesLocked = varsity?.coursesLocked ?? true;

  return varsityLoading ? (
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
            <Card>
              <CardHeader>
                <CardTitle>
                  Courses Offered
                  {!coursesLocked && coursesData && (
                    <span className="ml-2 text-sm font-normal text-muted-foreground">
                      ({coursesData.totalCourses})
                    </span>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {!isAuthenticated && (
                  <LockedCoursesState
                    totalCourses={varsity?.totalCourses ?? 0}
                    varsityName={varsity?.name}
                    reason="unauthenticated"
                  />
                )}

                {isAuthenticated && coursesLocked && (
                  <LockedCoursesState
                    totalCourses={varsity?.totalCourses ?? 0}
                    varsityName={varsity?.name}
                    reason="free"
                  />
                )}

                {isAuthenticated && !coursesLocked && (
                  <>
                    {/* Search + faculty filters */}
                    <div className="mb-6 flex flex-col gap-4">
                      <div className="relative w-full md:w-1/2">
                        <Search className="absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          type="text"
                          placeholder="Search courses..."
                          className="pl-10"
                          value={searchInput}
                          onChange={(e) => setSearchInput(e.target.value)}
                        />
                      </div>
                      {(varsity?.faculties?.length ?? 0) > 0 && (
                        <div className="flex flex-wrap gap-2">
                          <Button
                            size="sm"
                            variant={!facultyId ? "default" : "outline"}
                            onClick={() => setFacultyId(undefined)}
                          >
                            All
                          </Button>
                          {varsity!.faculties.map((f) => (
                            <Button
                              key={f.facultyId}
                              size="sm"
                              variant={facultyId === f.facultyId ? "default" : "outline"}
                              onClick={() =>
                                setFacultyId(
                                  facultyId === f.facultyId ? undefined : f.facultyId,
                                )
                              }
                            >
                              {f.name}
                            </Button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Course grid */}
                    {coursesLoading ? (
                      <CoursesSkeleton />
                    ) : (coursesData?.courses.length ?? 0) === 0 && varsity?.totalCourses === 0 ? (
                      <div className="mt-4 flex flex-col items-center justify-center text-center text-muted-foreground">
                        <CloudDownload className="mb-2 size-36" />
                        <p className="text-lg font-bold">Courses coming soon</p>
                      </div>
                    ) : (coursesData?.courses.length ?? 0) === 0 ? (
                      <p className="mt-4 text-center text-muted-foreground">
                        No courses found matching your search.
                      </p>
                    ) : (
                      <div
                        className={`grid grid-cols-1 gap-4 transition-opacity md:grid-cols-3 ${coursesFetching ? "opacity-60" : ""}`}
                      >
                        {coursesData?.courses.map((course) => (
                          <CourseCard
                            key={course.courseId}
                            varsityHue={varsity?.hue}
                            course={course}
                          />
                        ))}
                      </div>
                    )}

                    {/* Pagination */}
                    {(coursesData?.totalPages ?? 1) > 1 && (
                      <div className="mt-6 flex items-center justify-between">
                        <p className="text-sm text-muted-foreground">
                          Page {page + 1} of {coursesData?.totalPages}
                        </p>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            disabled={page === 0}
                            onClick={() => setPage((p) => p - 1)}
                          >
                            <ChevronLeft className="mr-1 size-4" /> Previous
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            disabled={page >= (coursesData?.totalPages ?? 1) - 1}
                            onClick={() => setPage((p) => p + 1)}
                          >
                            Next <ChevronRight className="ml-1 size-4" />
                          </Button>
                        </div>
                      </div>
                    )}
                  </>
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
                  Admissions information for {varsity?.name} will be available soon.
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
                  Information about campus facilities at {varsity?.name} will be available soon.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

type LockedProps = {
  totalCourses: number;
  varsityName?: string;
  reason: "unauthenticated" | "free";
};

const LockedCoursesState = ({ totalCourses, varsityName, reason }: LockedProps) => (
  <div>
    <div className="relative mb-4">
      <div className="pointer-events-none grid select-none grid-cols-1 gap-4 blur-sm md:grid-cols-3">
        {Array.from({ length: Math.min(totalCourses || GHOST_COUNT, GHOST_COUNT) }).map((_, i) => (
          <GhostCourseCard key={i} />
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/60 to-background" />
    </div>

    <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed py-8 text-center">
      <div className="flex size-12 items-center justify-center rounded-full bg-muted">
        <Lock className="size-5 text-muted-foreground" />
      </div>
      <div>
        <p className="font-semibold">
          {totalCourses > 0
            ? `${totalCourses} course${totalCourses !== 1 ? "s" : ""} at ${varsityName ?? "this varsity"}`
            : `Courses at ${varsityName ?? "this varsity"}`}
        </p>
        <p className="mt-1 max-w-xs text-sm text-muted-foreground">
          {reason === "unauthenticated"
            ? "Sign in to your account, then upgrade to Premium to view the full course list."
            : "Upgrade to Premium to unlock the full course list with APS requirements and subject breakdown."}
        </p>
      </div>
      {reason === "unauthenticated" ? (
        <Link href="/authentication/login">
          <Button size="sm">
            <LogIn className="mr-2 size-4" />
            Sign in
          </Button>
        </Link>
      ) : (
        <UpgradeModal
          trigger={
            <Button
              size="sm"
              className="bg-amber-600 text-white hover:bg-amber-700 dark:bg-amber-500 dark:hover:bg-amber-400"
            >
              <Sparkles className="mr-2 size-4" />
              Unlock courses — R{process.env.NEXT_PUBLIC_PREMIUM_PRICE_ZAR}/year
            </Button>
          }
        />
      )}
    </div>
  </div>
);

const GhostCourseCard = () => (
  <div className="rounded-lg border p-4">
    <div className="flex items-start justify-between">
      <div className="flex-1 space-y-2">
        <div className="h-4 w-3/4 rounded bg-muted" />
        <div className="h-3 w-1/2 rounded bg-muted" />
      </div>
      <div className="ml-4 flex flex-col items-center gap-1">
        <div className="h-8 w-10 rounded bg-muted" />
        <div className="h-2 w-6 rounded bg-muted" />
      </div>
    </div>
  </div>
);

const CoursesSkeleton = () => (
  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
    {Array.from({ length: PAGE_SIZE }).map((_, i) => (
      <Skeleton key={i} className="h-20 rounded-lg" />
    ))}
  </div>
);
