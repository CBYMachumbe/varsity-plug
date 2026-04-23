"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  defaultGrades,
  FormSubject,
  SubjectsMapper,
} from "@/app/dashboard/_components/subjects-mapper";
import { getStoredSubjects } from "@/lib/helpers/aps-score/store";

interface SubjectMarkStepProps {
  onUpdate: (
    marks: { subjectId: string; obtainedMarks: number; category: string }[],
  ) => void;
  onNext: () => void;
  onBack: () => void;
}

const storedSubjects = getStoredSubjects();
const mapInitialGrades = (): FormSubject[] => {
  for (var i = 0; i < defaultGrades.length; i++) {
    const storedSubject = storedSubjects?.[i];
    if (storedSubject?.id === "HL") {
      defaultGrades.find((g) => g.category === "Home Language")!.grade =
        storedSubject.mark;
    }
    if (storedSubject?.id === "FAL") {
      defaultGrades.find(
        (g) => g.category === "First Additional Language",
      )!.grade = storedSubject.mark;
    }
    if (storedSubject?.id === "MATH") {
      defaultGrades.find((g) => g.category === "Mathematics")!.grade =
        storedSubject.mark;
    }
    if (storedSubject?.id === "LO") {
      defaultGrades.find((g) => g.category === "Life Orientation")!.grade =
        storedSubject.mark;
    }
    if (storedSubject?.id === "S1") {
      defaultGrades.find((g) => g.formLabel === "Subject 1")!.grade =
        storedSubject.mark;
    }
    if (storedSubject?.id === "S2") {
      defaultGrades.find((g) => g.formLabel === "Subject 2")!.grade =
        storedSubject.mark;
    }
    if (storedSubject?.id === "S3") {
      defaultGrades.find((g) => g.formLabel === "Subject 3")!.grade =
        storedSubject.mark;
    }
  }
  return defaultGrades;
};

export function SubjectMarkStep({
  onUpdate,
  onNext,
  onBack,
}: SubjectMarkStepProps) {
  const [grades, setGrades] = useState<FormSubject[]>(mapInitialGrades());

  const handleOnNext = () => {
    const hasAllSubjects =
      grades.filter(({ subjectId }) => subjectId === "").length === 0;

    if (hasAllSubjects) {
      const marks = grades.map(({ subjectId, category, grade }) => ({
        subjectId,
        category,
        obtainedMarks: grade,
      }));
      onUpdate(marks);
      onNext();
    }
  };

  return (
    <div className="flex flex-col">
      <div className="mb-6 text-center">
        <h2 className="text-balance text-2xl font-bold tracking-tight text-foreground md:text-3xl">
          What are your current marks?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">
          Please supply your current marks and subjects
        </p>
      </div>

      <SubjectsMapper grades={grades} setGrades={setGrades} />

      <div className="mt-6 flex gap-3">
        <Button
          variant="outline"
          onClick={onBack}
          className="flex-1 rounded-xl"
        >
          Back
        </Button>
        <Button
          onClick={handleOnNext}
          disabled={
            grades.filter(({ subjectId }) => subjectId === "").length > 0
          }
          className="flex-1 rounded-xl font-semibold"
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
