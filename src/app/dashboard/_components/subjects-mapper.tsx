"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Edit } from "lucide-react";
import { Label } from "@/components/ui/label";
import { api } from "@/trpc/react";
import { toast } from "sonner";
import { clearStoredSubject } from "@/lib/helpers/aps-score";

type FormSubject = {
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

export const SubjectsMapper = ({
  mapperLabel = "Edit Subjects",
}: {
  mapperLabel: string;
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data } = api.subjects.getAllSubjects.useQuery();
  const { data: learner } = api.learner.getLearner.useQuery();
  const { mutateAsync: submitMappedGrades } =
    api.leanerGrade.createOrUpdateLearnerGrade.useMutation();
  const subjects = data?.subjects;
  const { invalidate: invalidateLearnerData } =
    api.useUtils().learner.getLearner;
  const { invalidate: invalidateLearnerGradeData } =
    api.useUtils().leanerGrade.getLearnerGrades;

  const [grades, setGrades] = useState<FormSubject[]>([
    {
      formLabel: "Home Language",
      subjectId: "a185954c-5a99-46f5-8c33-41698a391b40",
      grade: 75,
      category: "Home Language",
    },
    {
      formLabel: "First Additional Language",
      subjectId: "0cb841b0-0ba0-4f9b-b49b-0dc1032b252a",
      grade: 70,
      category: "First Additional Language",
    },
    {
      formLabel: "Mathematics",
      subjectId: "ef35c88d-f071-48b4-8bb5-bf113ca0296c",
      grade: 80,
      category: "Mathematics",
    },
    {
      formLabel: "Life Orientation",
      subjectId: "11de810e-2941-4119-8719-0e751d3b3570",
      grade: 85,
      category: "Life Orientation",
    },
    {
      formLabel: "Subject 1",
      subjectId: "18c2f264-82d1-4249-8379-8822289e7bb0",
      grade: 78,
      category: "Other",
    },
    {
      formLabel: "Subject 2",
      subjectId: "93375d71-feed-4e99-8fa4-2e56dadcab2b",
      grade: 82,
      category: "Other",
    },
    {
      formLabel: "Subject 3",
      subjectId: "c463dd77-2abf-409c-8042-f4d19a1b52b6",
      grade: 76,
      category: "Other",
    },
  ]);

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

  const submitGrades = async () => {
    await submitMappedGrades({
      gradeId: learner?.gradeId || "",
      learnerId: learner?.leanerId || "",
      marks: grades.map(({ subjectId, category, grade }) => ({
        subjectId,
        category,
        obtainedMarks: grade,
      })),
    });
    toast.success("Your marks have been updated successfully!");
    invalidateLearnerData();
    invalidateLearnerGradeData();
    setIsModalOpen(false);
    // todo: clear subjects from local storage
    clearStoredSubject();
  };

  if (!subjects) return null;

  return (
    <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Edit className="mr-2 h-4 w-4" />
          {mapperLabel}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Update Your Grades</DialogTitle>
          <DialogDescription>
            Select your subjects and enter your grades. Click save when
            you&apos;re done.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          {grades.map(({ subjectId, grade, category, formLabel }) => (
            <div
              key={formLabel}
              className="grid grid-cols-4 items-center gap-4"
            >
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
        <DialogFooter>
          <Button onClick={submitGrades}>Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
