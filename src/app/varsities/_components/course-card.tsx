import { FacultyDisplay } from "@/components/faculty-display";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { api } from "@/trpc/react";
import React from "react";

type CourseCardProps = {
  course?: {
    name: string;
    courseId: string;
    minimumAPS: string;
    varsityId: string;
    facultyId: string;
    faculty: {
      name: string;
      facultyId: string;
    };
  };
  varsityHue?: string;
};

export const CourseCard = ({ course, varsityHue }: CourseCardProps) => {
  // todo: get course by Id
  const { data: fullCourseDetails } = api.courses.getCourseById.useQuery({
    courseId: course?.courseId ?? "",
  });
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Card className="cursor-pointer border" key={course?.courseId}>
          <CardContent className="flex justify-between p-4">
            <div className="">
              <h3 className="flex items-center font-semibold">
                {course?.name}
              </h3>
              <FacultyDisplay facultyName={course?.faculty.name} />
            </div>
            <div className="flex flex-col items-center">
              <p className="text-3xl font-bold text-primary/40 dark:text-primary/40">
                {course?.minimumAPS}
              </p>
              <p className="text-xs text-muted-foreground">APS</p>
            </div>
          </CardContent>
        </Card>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{course?.name}</DialogTitle>
          <DialogDescription>
            Course Descriptions - Select your subjects and enter your grades.
            Click save when you&apos;re done.
          </DialogDescription>
        </DialogHeader>
        <div className="flex gap-4">
          <div>
            <FacultyDisplay
              facultyName={course?.faculty.name}
              hue={varsityHue}
            />
            <h4 className="mb-2 text-sm font-semibold text-muted-foreground">
              Subject Requirements
            </h4>
            {fullCourseDetails?.courseSubjects.map((m) => (
              <Badge
                variant="outline"
                className={`mb-1 mr-2 border-[${varsityHue}]`}
                key={m.courseId}
              >
                {`${m.subjects?.label} - ${m.minimumRequiredMark}%`}
              </Badge>
            ))}
          </div>
          <div className="right-0 top-0 flex flex-col items-center">
            <p className="text-8xl font-bold text-primary/40 dark:text-primary/40">
              {course?.minimumAPS}
            </p>
            <p className="text-xs text-muted-foreground">APS</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
