import React, { useState, useEffect } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { OnboardingWizard } from "./onboarding-wizard";
import { api } from "@/trpc/react";

export interface OnboardingData {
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

  useEffect(() => {
    if (!isLoading && !preferences) {
      setIsOpen(true);
    }
  }, [preferences, isLoading]);

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleComplete = async (data: OnboardingData) => {
    try {
      await savePreferences.mutateAsync(data);
      setIsOpen(false);
    } catch (error) {
      console.error("Failed to save preferences:", error);
      // You might want to show an error message to the user here
    }
  };

  return (
    <Dialog open={isOpen} aria-labelledby="dialog-no-close-button-title">
      <DialogContent
        className="max-h-[90vh] min-h-[90vh] min-w-[80vw] max-w-[80vw]"
        showCloseButton={false}
      >
        <OnboardingWizard onClose={handleClose} onComplete={handleComplete} />
      </DialogContent>
    </Dialog>
  );
};
