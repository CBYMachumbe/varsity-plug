import React, { useState, useEffect } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { OnboardingWizard } from "./onboarding-wizard";
import { api } from "@/trpc/react";
import { clearStoredSubject } from "@/lib/helpers/aps-score";

export interface OnboardingData {
  marks: { subjectId: string; obtainedMarks: number; category: string }[];
  interests: string[];
  career: string | null;
  customCareer: string;
  cities: string[];
}

export const OnboardingDialog: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { data: preferences, isLoading } =
    api.userPreferences.getPreferences.useQuery();
  const savePreferences = api.userPreferences.savePreferences.useMutation();

  const { data: qualifiedCourses, refetch } = api.compute.compute.useQuery(
    undefined,
    {
      enabled: false,
    },
  );

  const { mutateAsync: submitMappedGrades } =
    api.leanerGrade.createOrUpdateLearnerGrade.useMutation();

  const { data: learner } = api.learner.getLearner.useQuery();

  const { invalidate: invalidateLearnerData } =
    api.useUtils().learner.getLearner;
  const { invalidate: invalidateLearnerGradeData } =
    api.useUtils().leanerGrade.getLearnerGrades;

  useEffect(() => {
    if (!isLoading && !preferences) {
      setIsOpen(true);
    }
  }, [preferences, isLoading]);

  const handleClose = () => {
    setIsOpen(false);
  };

  const submitGrades = async (
    marks: { subjectId: string; obtainedMarks: number; category: string }[],
  ) => {
    await submitMappedGrades({
      gradeId: learner?.gradeId || "",
      learnerId: learner?.leanerId || "",
      marks,
    });
    invalidateLearnerData();
    invalidateLearnerGradeData();
    clearStoredSubject();
  };

  const handleComplete = async (data: OnboardingData) => {
    try {
      await savePreferences.mutateAsync(data);
      await submitGrades(data.marks);
      await refetch();
      setIsOpen(false);
    } catch (error) {
      console.error("Failed to save preferences:", error);
      // You might want to show an error message to the user here
    }
  };

  return (
    <Dialog open={isOpen} aria-labelledby="dialog-no-close-button-title">
      <DialogContent
        className="max-h-[90vh] min-w-[80vw] max-w-[80vw] md:min-h-[90vh]"
        showCloseButton={false}
      >
        <OnboardingWizard onClose={handleClose} onComplete={handleComplete} />
      </DialogContent>
    </Dialog>
  );
};
