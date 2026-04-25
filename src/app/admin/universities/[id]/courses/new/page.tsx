import { notFound } from "next/navigation";
import Link from "next/link";
import { api } from "@/trpc/server";
import CourseForm from "../_components/course-form";

export default async function NewCoursePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [varsity, faculties, { subjects }, { careers }, { interests }] =
    await Promise.all([
      api.adminVarsities.getById({ varsityId: id }),
      api.adminFaculties.getByVarsityId({ varsityId: id }),
      api.subjects.getAllSubjects(),
      api.careers.getAllCareers(),
      api.interests.getAllInterests(),
    ]);

  if (!varsity) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-6">
        <Link
          href={`/admin/universities/${id}/courses`}
          className="text-muted-foreground hover:text-foreground mb-2 inline-block text-sm"
        >
          ← {varsity.name} — Courses
        </Link>
        <h1 className="text-2xl font-bold">Add course</h1>
      </div>

      <CourseForm
        varsityId={id}
        faculties={faculties}
        subjectGroups={subjects}
        careers={careers}
        interests={interests}
      />
    </div>
  );
}
