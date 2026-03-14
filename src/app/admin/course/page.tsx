import React from "react";
import Link from "next/link";
import { api } from "@/trpc/server";

export default async function CourseAdminPage() {
  const courses = await api.courses.getAllCourses();

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Courses Overview</h1>
        <Link
          href="/admin/course/add-new"
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Add Course
        </Link>
      </div>
      <div className="mb-4">
        <span className="text-lg font-semibold">
          Total Courses: {courses.length}
        </span>
      </div>
      <table className="w-full rounded border border-gray-200">
        <thead>
          <tr className="">
            <th className="p-2 text-left">Name</th>
            <th className="p-2 text-left">Program Type</th>
            <th className="p-2 text-left">Qualification</th>
            <th className="p-2 text-left">NQF Level</th>
            <th className="p-2 text-left">Years</th>
            <th className="p-2 text-left">Minimum APS</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <tr key={course.courseId} className="border-t">
              <td className="p-2">{course.name}</td>
              <td className="p-2">{course.programType}</td>
              <td className="p-2">{course.qualificationType}</td>
              <td className="p-2">{course.nqfLevel}</td>
              <td className="p-2">{course.yearsOfStudy}</td>
              <td className="p-2">{course.minimumAPS}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
