import { notFound } from "next/navigation";
import Link from "next/link";
import { api } from "@/trpc/server";
import CourseForm from "../_components/course-form";

export default async function EditCoursePage({
  params,
}: {
  params: Promise<{ id: string; courseId: string }>;
}) {
  const { id, courseId } = await params;

  const [varsity, course, faculties, { subjects }, { careers }, { interests }] =
    await Promise.all([
      api.adminVarsities.getById({ varsityId: id }),
      api.adminCourses.getById({ courseId }),
      api.adminFaculties.getByVarsityId({ varsityId: id }),
      api.subjects.getAllSubjects(),
      api.careers.getAllCareers(),
      api.interests.getAllInterests(),
    ]);

  if (!varsity || !course) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-6">
        <Link
          href={`/admin/universities/${id}/courses`}
          className="text-muted-foreground hover:text-foreground mb-2 inline-block text-sm"
        >
          ← {varsity.name} — Courses
        </Link>
        <h1 className="text-2xl font-bold">{course.name}</h1>
      </div>

      <CourseForm
        varsityId={id}
        courseId={courseId}
        faculties={faculties}
        subjectGroups={subjects}
        careers={careers}
        interests={interests}
        defaultValues={{
          name: course.name,
          description: course.description ?? "",
          minimumAPS: Number(course.minimumAPS),
          programType: course.programType,
          nqfLevel: course.nqfLevel,
          qualificationType: course.qualificationType,
          yearsOfStudy: course.yearsOfStudy,
          facultyId: course.facultyId,
          subjects: course.courseSubjects.map((cs) => ({
            subjectId: cs.subjectId,
            minimumRequiredMark: Number(cs.minimumRequiredMark),
            isRequired: cs.isRequired,
          })),
          careerIds: course.careers.map((c) => c.careerId),
          interestIds: course.interests.map((i) => i.interestId),
        }}
      />
    </div>
  );
}
