"use client";

import { useState } from "react";
import {
  Monitor,
  Stethoscope,
  Briefcase,
  Hammer,
  Megaphone,
  GraduationCap,
  PenTool,
  Shield,
  Plane,
  Sprout,
  Users,
  Clapperboard,
  BarChart,
  FlaskConical,
  Wrench,
  Palette,
  Scale,
  Building,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { api } from "@/trpc/react";

const iconMap = {
  Monitor,
  Stethoscope,
  Briefcase,
  Hammer,
  Megaphone,
  GraduationCap,
  PenTool,
  Shield,
  Plane,
  Sprout,
  Users,
  Clapperboard,
  BarChart,
  FlaskConical,
  Wrench,
  Palette,
  Scale,
  Building,
  TrendingUp,
};

interface CareerStepProps {
  selectedCareer: string | null;
  onUpdate: (career: string | null, custom: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export function CareerStep({
  selectedCareer,
  onUpdate,
  onNext,
  onBack,
}: CareerStepProps) {
  const [career, setCareer] = useState<string | null>(selectedCareer);
  const { data: careersData } = api.careers.getAllCareers.useQuery();

  const selectCareer = (id: string) => {
    const newCareer = career === id ? null : id;
    setCareer(newCareer);
    onUpdate(newCareer, "");
  };

  const hasSelection = career !== null;

  if (!careersData) {
    return <div>Loading...</div>;
  }

  const careerPathsWithIcons = careersData.careers.map((path) => ({
    ...path,
    icon: iconMap[path.icon as keyof typeof iconMap],
  }));

  return (
    <div className="flex flex-col">
      <div className="mb-6 text-center">
        <h2 className="text-balance text-2xl font-bold tracking-tight text-foreground md:text-3xl">
          What career excites you?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">
          Choose a career path or describe your dream job below.
        </p>
      </div>

      <div
        className="grid grid-cols-1 gap-3 overflow-y-auto md:grid-cols-2"
        style={{ maxHeight: "500px", minHeight: "200px" }}
      >
        {careerPathsWithIcons.map((path) => {
          const isSelected = career === path.careerId;
          return (
            <button
              key={path.careerId}
              onClick={() => selectCareer(path.careerId)}
              className={cn(
                "flex items-start gap-3 rounded-xl border-2 p-4 text-left transition-all duration-200",
                "hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                isSelected
                  ? "border-primary bg-primary/5 shadow-sm"
                  : "border-border bg-card hover:border-primary/40",
              )}
              aria-pressed={isSelected}
            >
              <div
                className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors",
                  isSelected ? "bg-primary/10" : "bg-muted",
                )}
              >
                <path.icon
                  className={cn(
                    "h-5 w-5 transition-colors",
                    isSelected ? "text-primary" : "text-muted-foreground",
                  )}
                />
              </div>
              <div className="min-w-0 flex-1">
                <p
                  className={cn(
                    "text-sm font-semibold transition-colors",
                    isSelected ? "text-foreground" : "text-foreground",
                  )}
                >
                  {path.label}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {path.example}
                </p>
              </div>
              {isSelected && (
                <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary">
                  <svg
                    className="h-3 w-3 text-primary-foreground"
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
                </div>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex gap-3">
        <Button
          variant="outline"
          onClick={onBack}
          className="flex-1 rounded-xl"
        >
          Back
        </Button>
        <Button
          onClick={onNext}
          disabled={!hasSelection}
          className="flex-1 rounded-xl font-semibold"
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
