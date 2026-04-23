"use client";

import {
  Sparkles,
  MapPin,
  Briefcase,
  Check,
  ArrowRight,
  CheckCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface SummaryStepProps {
  marks: {
    subjectId: string;
    obtainedMarks: number;
    category: string;
    label: string;
  }[];
  interests: string[];
  career: string | null;
  cities: string[];
  onBack: () => void;
  onComplete: () => void;
}

export function SummaryStep({
  marks,
  interests,
  career,
  cities,
  onBack,
  onComplete,
}: SummaryStepProps) {
  const careerDisplay = career;

  return (
    <div className="flex flex-col items-center">
      <h2 className="mb-2 text-balance text-center text-2xl font-bold tracking-tight text-foreground md:text-3xl">
        {"Here's your information"}
      </h2>
      <p className="mb-8 text-center text-sm leading-relaxed text-muted-foreground md:text-base">
        Review your choices before we find your matches.
      </p>

      <div className="w-full max-w-lg space-y-4">
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="mb-3 flex items-center gap-2">
            <CheckCheck className="h-4 w-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">
              Your Marks
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {marks.map(({ subjectId, obtainedMarks, label }) => (
              <span
                key={subjectId}
                className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
              >
                {label}: {obtainedMarks}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="mb-3 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">
              Your Interests
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {interests.map((label) => (
              <span
                key={label}
                className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
              >
                {label}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <div className="mb-3 flex items-center gap-2">
            <Briefcase className="h-4 w-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">
              Career Direction
            </h3>
          </div>
          <p className="text-sm text-muted-foreground">{careerDisplay}</p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <div className="mb-3 flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">
              Preferred Cities
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {cities.map((name) => (
              <span
                key={name}
                className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
              >
                <MapPin className="h-3 w-3" />
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 flex w-full max-w-lg gap-3">
        <Button
          variant="outline"
          onClick={onBack}
          className="flex-1 rounded-xl"
        >
          Edit Choices
        </Button>
        <Button
          onClick={onComplete}
          className="flex-1 rounded-xl font-semibold"
        >
          Find My Courses
          <ArrowRight className="ml-1 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
