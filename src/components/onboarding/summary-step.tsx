"use client";

import { Sparkles, MapPin, Briefcase, Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SummaryStepProps {
  interests: string[];
  career: string | null;
  customCareer: string;
  cities: string[];
  onBack: () => void;
  onComplete: () => void;
}

const INTEREST_LABELS: Record<string, string> = {
  "art-design": "Art & Design",
  "computer-science": "Computer Science",
  science: "Science",
  music: "Music",
  mathematics: "Mathematics",
  languages: "Languages",
  healthcare: "Healthcare",
  literature: "Literature",
  photography: "Photography & Film",
  environment: "Environment",
  law: "Law & Politics",
  business: "Business & Finance",
  engineering: "Engineering",
  writing: "Creative Writing",
  sports: "Sports Science",
  "performing-arts": "Performing Arts",
};

const CAREER_LABELS: Record<string, string> = {
  tech: "Technology & Software",
  healthcare: "Healthcare & Medicine",
  business: "Business & Management",
  engineering: "Engineering",
  marketing: "Marketing & Media",
  education: "Education & Research",
  creative: "Creative & Design",
  law: "Law & Public Service",
  travel: "Travel & Hospitality",
  environment: "Environmental",
  social: "Social Sciences",
  entertainment: "Entertainment & Arts",
};

const CITY_LABELS: Record<string, string> = {
  london: "London",
  manchester: "Manchester",
  edinburgh: "Edinburgh",
  birmingham: "Birmingham",
  bristol: "Bristol",
  leeds: "Leeds",
  glasgow: "Glasgow",
  cardiff: "Cardiff",
  nottingham: "Nottingham",
  brighton: "Brighton",
  liverpool: "Liverpool",
  oxford: "Oxford",
};

export function SummaryStep({
  interests,
  career,
  customCareer,
  cities,
  onBack,
  onComplete,
}: SummaryStepProps) {
  const careerDisplay = career
    ? (CAREER_LABELS[career] ?? career)
    : customCareer;

  return (
    <div className="flex flex-col items-center">
      <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/20">
        <Check className="h-8 w-8 text-accent-foreground" />
      </div>

      <h2 className="mb-2 text-balance text-center text-2xl font-bold tracking-tight text-foreground md:text-3xl">
        {"Here's your profile"}
      </h2>
      <p className="mb-8 text-center text-sm leading-relaxed text-muted-foreground md:text-base">
        Review your choices before we find your matches.
      </p>

      <div className="w-full max-w-lg space-y-4">
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="mb-3 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">
              Your Interests
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {interests.map((id) => (
              <span
                key={id}
                className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
              >
                {INTEREST_LABELS[id] ?? id}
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
            {cities.map((id) => (
              <span
                key={id}
                className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
              >
                <MapPin className="h-3 w-3" />
                {CITY_LABELS[id] ?? id}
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
