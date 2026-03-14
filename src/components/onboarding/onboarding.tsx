import React, { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { OnboardingWizard } from "./onboarding-wizard";

export interface OnboardingData {
  interests: string[];
  career: string | null;
  customCareer: string;
  cities: string[];
}

export const OnboardingDialog: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true); // todo: check if we have preferences saved, if not show dialog

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleComplete = (data: OnboardingData) => {
    console.log("Onboarding complete with data:", data);
    setIsOpen(false);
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
