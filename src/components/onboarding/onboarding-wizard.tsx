"use client";

import { useState, useCallback, useEffect, useMemo } from "react";
import { cn } from "@/lib/utils";
import { WelcomeStep } from "./welcome-step";
import { InterestsStep } from "./interests-step";
import { CareerStep } from "./career-step";
import { CityStep } from "./city-step";
import { SummaryStep } from "./summary-step";
import { CompleteStep } from "./complete-step";
import { type OnboardingData } from "./onboarding";
import { api } from "@/trpc/react";
import { SubjectMarkStep } from "./subject-mark-step";

const STEPS = [
  { id: "welcome", label: "Welcome" },
  { id: "subjects", label: "Subjects" },
  { id: "interests", label: "Interests" },
  { id: "career", label: "Career" },
  { id: "city", label: "Location" },
  { id: "summary", label: "Review" },
];

type OnboardingWizardProps = {
  onClose: () => void;
  onComplete: (data: OnboardingData) => void;
  initialData?: OnboardingData;
};

export function OnboardingWizard({
  onClose,
  onComplete,
  initialData,
}: OnboardingWizardProps) {
  const [step, setStep] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [data, setData] = useState<OnboardingData>(
    initialData ?? {
      marks: [],
      interests: [],
      career: null,
      customCareer: "",
      cities: [],
    },
  );

  // Sync state if initialData changes after first render
  useEffect(() => {
    if (initialData) {
      setData(initialData);
    }
  }, [initialData]);

  const { data: allCities } = api.cities.getAllCities.useQuery();
  const { data: allInterests } = api.interests.getAllInterests.useQuery();
  const { data: allCareers } = api.careers.getAllCareers.useQuery();

  const namedCities = useMemo(() => {
    return data.cities
      .map((cityId) => allCities?.find((c) => c.id === cityId))
      .filter(Boolean)
      .map((c) => c!.name);
  }, [data.cities, allCities]);

  const namedInterests = useMemo(() => {
    return data.interests
      .map((interestId) =>
        allInterests?.interests.find((i) => i.interestId === interestId),
      )
      .filter(Boolean)
      .map((i) => i!.label);
  }, [data.interests, allInterests]);

  const namedCareer = useMemo(() => {
    if (!data.career || !allCareers) return null;
    const career = allCareers.careers.find((c) => c.careerId === data.career);
    return career?.label ?? null;
  }, [data.career, allCareers]);

  const namedMarks = useMemo(() => {
    return data.marks.map((mark) => {
      const label = mark.category; // You can map this to a more user-friendly label if needed
      return {
        ...mark,
        label,
      };
    });
  }, [data.marks]);

  const handleComplete = useCallback(() => {
    onComplete(data);
    onClose();
  }, [data, onComplete, onClose]);

  const next = useCallback(() => {
    if (step < STEPS.length - 1) {
      setStep((s) => s + 1);
    }
  }, [step]);

  const back = useCallback(() => {
    if (step > 0) {
      setStep((s) => s - 1);
    }
  }, [step]);

  const progressPercent = isComplete ? 100 : (step / (STEPS.length - 1)) * 100;

  if (isComplete) {
    return <CompleteStep onClose={handleComplete} />;
  }

  return (
    <div className="flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-card/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-full items-center justify-center px-4 py-3">
          {step > 0 && (
            <div className="hidden items-center gap-1 md:flex">
              {STEPS.slice(1).map((s, i) => (
                <div key={s.id} className="flex items-center gap-1">
                  <div
                    className={cn(
                      "flex h-7 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-colors",
                      i + 1 < step
                        ? "bg-primary/10 text-primary"
                        : i + 1 === step
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground",
                    )}
                  >
                    {i + 1 < step ? (
                      <svg
                        className="h-3 w-3"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    ) : (
                      <span>{i + 1}</span>
                    )}
                    <span className="hidden lg:inline">{s.label}</span>
                  </div>
                  {i < STEPS.length - 2 && (
                    <div
                      className={cn(
                        "h-px w-4 transition-colors",
                        i + 1 < step ? "bg-primary/40" : "bg-border",
                      )}
                    />
                  )}
                </div>
              ))}
            </div>
          )}
          {step > 0 && (
            <span className="text-xs text-muted-foreground md:hidden">
              {step} of {STEPS.length - 1}
            </span>
          )}
        </div>
        {/* Progress bar */}
        {step !== 0 && (
          <div className="h-1 w-full bg-muted">
            <div
              className="h-full bg-primary transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        )}
      </header>

      {/* Content */}
      <main className="flex flex-1 justify-center px-4 py-6 md:py-10">
        <div className="w-full max-w-2xl">
          <div className="transition-opacity duration-300" key={step}>
            {step === 0 && <WelcomeStep onNext={next} />}
            {step === 1 && (
              <SubjectMarkStep
                onUpdate={(marks) => setData((d) => ({ ...d, marks }))}
                onNext={next}
                onBack={back}
              />
            )}
            {step === 2 && (
              <InterestsStep
                selected={data.interests}
                onUpdate={(interests) => setData((d) => ({ ...d, interests }))}
                onNext={next}
                onBack={back}
              />
            )}
            {step === 3 && (
              <CareerStep
                selectedCareer={data.career}
                onUpdate={(career, customCareer) =>
                  setData((d) => ({ ...d, career, customCareer }))
                }
                onNext={next}
                onBack={back}
              />
            )}
            {step === 4 && (
              <CityStep
                dbCities={allCities}
                selectedCities={data.cities}
                onUpdate={(cities) => setData((d) => ({ ...d, cities }))}
                onNext={next}
                onBack={back}
              />
            )}
            {step === 5 && (
              <SummaryStep
                marks={namedMarks}
                interests={namedInterests}
                career={namedCareer}
                cities={namedCities}
                onBack={back}
                onComplete={() => setIsComplete(true)}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
