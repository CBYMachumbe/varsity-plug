"use client";

import { Dispatch, SetStateAction, useState } from "react";
import { Button } from "@/components/ui/button";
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
import { defaultGrades, FormSubject, SubjectsMapper } from "./subjects-mapper";
import { toast } from "sonner";
import { api } from "@/trpc/react";
import { clearStoredSubject } from "@/lib/helpers/aps-score";

type SubjectsMapperDialogProps = {
  mapperLabel: string;
};

export const SubjectsMapperDialog = ({
  mapperLabel = "Edit Subjects",
}: SubjectsMapperDialogProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [grades, setGrades] = useState<FormSubject[]>(defaultGrades);

  const { mutateAsync: submitMappedGrades } =
    api.leanerGrade.createOrUpdateLearnerGrade.useMutation();

  const { data: learner } = api.learner.getLearner.useQuery();

  const { invalidate: invalidateLearnerData } =
    api.useUtils().learner.getLearner;
  const { invalidate: invalidateLearnerGradeData } =
    api.useUtils().leanerGrade.getLearnerGrades;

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
    clearStoredSubject();
    setIsModalOpen(false);
  };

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
        <SubjectsMapper grades={grades} setGrades={setGrades} />
        <DialogFooter>
          <Button onClick={submitGrades}>Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
