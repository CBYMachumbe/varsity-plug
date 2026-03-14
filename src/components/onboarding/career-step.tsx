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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const CAREER_PATHS = [
  {
    id: "tech",
    label: "Technology & Software",
    icon: Monitor,
    example: "Developer, Data Analyst, UX Designer",
  },
  {
    id: "healthcare",
    label: "Healthcare & Medicine",
    icon: Stethoscope,
    example: "Doctor, Nurse, Therapist",
  },
  {
    id: "business",
    label: "Business & Management",
    icon: Briefcase,
    example: "Manager, Consultant, Entrepreneur",
  },
  {
    id: "engineering",
    label: "Engineering",
    icon: Hammer,
    example: "Civil, Mechanical, Electrical",
  },
  {
    id: "marketing",
    label: "Marketing & Media",
    icon: Megaphone,
    example: "Marketing, PR, Social Media",
  },
  {
    id: "education",
    label: "Education & Research",
    icon: GraduationCap,
    example: "Teacher, Professor, Researcher",
  },
  {
    id: "creative",
    label: "Creative & Design",
    icon: PenTool,
    example: "Graphic Designer, Architect, Artist",
  },
  {
    id: "law",
    label: "Law & Public Service",
    icon: Shield,
    example: "Lawyer, Policy Maker, Social Worker",
  },
  {
    id: "travel",
    label: "Travel & Hospitality",
    icon: Plane,
    example: "Tourism, Hotel Management, Events",
  },
  {
    id: "environment",
    label: "Environmental",
    icon: Sprout,
    example: "Sustainability, Conservation, Ecology",
  },
  {
    id: "social",
    label: "Social Sciences",
    icon: Users,
    example: "Psychologist, Sociologist, Counselor",
  },
  {
    id: "entertainment",
    label: "Entertainment & Arts",
    icon: Clapperboard,
    example: "Film, Music, Performance",
  },
];

interface CareerStepProps {
  selectedCareer: string | null;
  customCareer: string;
  onUpdate: (career: string | null, custom: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export function CareerStep({
  selectedCareer,
  customCareer,
  onUpdate,
  onNext,
  onBack,
}: CareerStepProps) {
  const [career, setCareer] = useState<string | null>(selectedCareer);
  const [custom, setCustom] = useState(customCareer);

  const selectCareer = (id: string) => {
    const newCareer = career === id ? null : id;
    setCareer(newCareer);
    setCustom("");
    onUpdate(newCareer, "");
  };

  const hasSelection = career !== null || custom.trim().length > 0;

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
        {CAREER_PATHS.map((path) => {
          const isSelected = career === path.id;
          return (
            <button
              key={path.id}
              onClick={() => selectCareer(path.id)}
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
