import { notFound } from "next/navigation";
import Link from "next/link";
import { api } from "@/trpc/server";
import CourseListClient from "./_components/course-list-client";
import FacultyManagerClient from "./_components/faculty-manager-client";

export default async function VarsityCoursesPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [varsity, courses, faculties] = await Promise.all([
    api.adminVarsities.getById({ varsityId: id }),
    api.adminCourses.getByVarsityId({ varsityId: id }),
    api.adminFaculties.getByVarsityId({ varsityId: id }),
  ]);

  if (!varsity) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6">
        <Link
          href="/admin/universities"
          className="text-muted-foreground hover:text-foreground mb-2 inline-block text-sm"
        >
          ← Universities
        </Link>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">{varsity.name} — Courses</h1>
            <p className="text-muted-foreground mt-1 text-sm">
              {courses.length} {courses.length === 1 ? "course" : "courses"}
            </p>
          </div>
          <Link
            href={`/admin/universities/${id}/courses/new`}
            className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-md px-4 py-2 text-sm font-medium"
          >
            Add Course
          </Link>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide">Faculties</h2>
        <FacultyManagerClient varsityId={id} initialFaculties={faculties} />
      </div>

      <CourseListClient varsityId={id} courses={courses} />
    </div>
  );
}
