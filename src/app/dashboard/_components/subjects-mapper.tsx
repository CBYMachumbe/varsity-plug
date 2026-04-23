"use client";

import { Dispatch, SetStateAction, useState } from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { api } from "@/trpc/react";
import { Button } from "@/components/ui/button";

export type FormSubject = {
  subjectId: string;
  grade: number;
  category:
    | "Home Language"
    | "First Additional Language"
    | "Mathematics"
    | "Life Orientation"
    | "Other";
  formLabel: string;
};

export const defaultGrades: FormSubject[] = [
  {
    formLabel: "Home Language",
    subjectId: "",
    grade: 50,
    category: "Home Language",
  },
  {
    formLabel: "First Additional Language",
    subjectId: "",
    grade: 50,
    category: "First Additional Language",
  },
  {
    formLabel: "Mathematics",
    subjectId: "",
    grade: 50,
    category: "Mathematics",
  },
  {
    formLabel: "Life Orientation",
    subjectId: "",
    grade: 50,
    category: "Life Orientation",
  },
  {
    formLabel: "Subject 1",
    subjectId: "",
    grade: 50,
    category: "Other",
  },
  {
    formLabel: "Subject 2",
    subjectId: "",
    grade: 50,
    category: "Other",
  },
  {
    formLabel: "Subject 3",
    subjectId: "",
    grade: 50,
    category: "Other",
  },
];

type SubjectsMapperProps = {
  grades: FormSubject[];
  setGrades: Dispatch<SetStateAction<FormSubject[]>>;
};

export const SubjectsMapper = ({ grades, setGrades }: SubjectsMapperProps) => {
  const { data } = api.subjects.getAllSubjects.useQuery();
  const subjects = data?.subjects;

  const updateSubject = (formLabel: string, subjectId: string) => {
    const indexToUpdate = grades.findIndex(
      ({ formLabel: label }) => label === formLabel,
    );
    if (indexToUpdate === -1 || !subjects) return;
    const subject = grades[indexToUpdate];
    if (subject && subject.subjectId !== subjectId) {
      subject.subjectId = subjectId;
      setGrades([...grades]);
    }
  };

  const updateGrade = (formLabel: string, grade: string) => {
    const indexToUpdate = grades.findIndex(
      ({ formLabel: label }) => label === formLabel,
    );
    if (indexToUpdate === -1 || !subjects) return;
    const subject = grades[indexToUpdate];
    if (subject) {
      subject.grade = Number(grade);
      setGrades([...grades]);
    }
  };

  if (!subjects) return null;

  return (
    <div className="grid gap-4 py-4">
      {grades.map(({ subjectId, grade, category, formLabel }) => (
        <div key={formLabel} className="grid grid-cols-4 items-center gap-4">
          <Label className="text-right">
            {formLabel === "First Additional Language"
              ? `First Add'l Language`
              : formLabel}
          </Label>
          <Select
            value={subjectId}
            onValueChange={(value) => updateSubject(formLabel, value)}
          >
            <SelectTrigger className="col-span-2">
              <SelectValue placeholder="Select subject" />
            </SelectTrigger>
            <SelectContent>
              {subjects[category].map((option) => (
                <SelectItem key={option.subjectId} value={option.subjectId}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input
            type="number"
            value={grade}
            onChange={(e) => updateGrade(formLabel, e.target.value)}
            className="col-span-1"
            min="0"
            max="100"
          />
        </div>
      ))}
    </div>
  );
};
