"use client";

import { useState } from "react";
import {
  Palette,
  Code,
  FlaskConical,
  Music,
  Calculator,
  Globe,
  Heart,
  BookOpen,
  Camera,
  Leaf,
  Scale,
  TrendingUp,
  Cpu,
  Pen,
  Dumbbell,
  Theater,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const INTERESTS = [
  { id: "art-design", label: "Art & Design", icon: Palette },
  { id: "computer-science", label: "Computer Science", icon: Code },
  { id: "science", label: "Science", icon: FlaskConical },
  { id: "music", label: "Music", icon: Music },
  { id: "mathematics", label: "Mathematics", icon: Calculator },
  { id: "languages", label: "Languages", icon: Globe },
  { id: "healthcare", label: "Healthcare", icon: Heart },
  { id: "literature", label: "Literature", icon: BookOpen },
  { id: "photography", label: "Photography & Film", icon: Camera },
  { id: "environment", label: "Environment", icon: Leaf },
  { id: "law", label: "Law & Politics", icon: Scale },
  { id: "business", label: "Business & Finance", icon: TrendingUp },
  { id: "engineering", label: "Engineering", icon: Cpu },
  { id: "writing", label: "Creative Writing", icon: Pen },
  { id: "sports", label: "Sports Science", icon: Dumbbell },
  { id: "performing-arts", label: "Performing Arts", icon: Theater },
];

interface InterestsStepProps {
  selected: string[];
  onUpdate: (interests: string[]) => void;
  onNext: () => void;
  onBack: () => void;
}

export function InterestsStep({
  selected,
  onUpdate,
  onNext,
  onBack,
}: InterestsStepProps) {
  const [interests, setInterests] = useState<string[]>(selected);

  const toggleInterest = (id: string) => {
    setInterests((prev) => {
      const updated = prev.includes(id)
        ? prev.filter((i) => i !== id)
        : [...prev, id];
      onUpdate(updated);
      return updated;
    });
  };

  return (
    <div className="flex flex-col">
      <div className="mb-2 text-center">
        <h2 className="text-balance text-2xl font-bold tracking-tight text-foreground md:text-3xl">
          What are you interested in?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">
          Pick as many as you like. This helps us find courses you will love.
        </p>
      </div>

      <div className="mb-2 flex items-center justify-center gap-2">
        <span
          className={cn(
            "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-colors",
            interests.length >= 3
              ? "bg-accent/20 text-accent-foreground"
              : "bg-muted text-muted-foreground",
          )}
        >
          {interests.length} selected{" "}
          {interests.length < 3 && `(pick at least 3)`}
        </span>
      </div>

      <div
        className="grid grid-cols-2 gap-3 overflow-y-auto md:grid-cols-4"
        style={{ maxHeight: "500px", minHeight: "200px" }}
      >
        {INTERESTS.map((interest) => {
          const isSelected = interests.includes(interest.id);
          return (
            <button
              key={interest.id}
              onClick={() => toggleInterest(interest.id)}
              className={cn(
                "group relative flex flex-col items-center gap-2 rounded-xl border-2 p-4 text-center transition-all duration-200",
                "hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                isSelected
                  ? "border-primary bg-primary/5 shadow-sm"
                  : "border-border bg-card hover:border-primary/40",
              )}
              aria-pressed={isSelected}
            >
              {isSelected && (
                <div className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary">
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
              <div
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-lg transition-colors",
                  isSelected
                    ? "bg-primary/10"
                    : "bg-muted group-hover:bg-primary/10",
                )}
              >
                <interest.icon
                  className={cn(
                    "h-5 w-5 transition-colors",
                    isSelected
                      ? "text-primary"
                      : "text-muted-foreground group-hover:text-primary",
                  )}
                />
              </div>
              <span
                className={cn(
                  "text-xs font-medium transition-colors md:text-sm",
                  isSelected
                    ? "text-foreground"
                    : "text-muted-foreground group-hover:text-foreground",
                )}
              >
                {interest.label}
              </span>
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
          disabled={interests.length < 3}
          className="flex-1 rounded-xl font-semibold"
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
