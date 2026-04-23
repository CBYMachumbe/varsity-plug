"use client";

import {
  GraduationCap,
  Sparkles,
  MapPin,
  Briefcase,
  CheckCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { DialogTitle } from "../ui/dialog";

interface WelcomeStepProps {
  onNext: () => void;
}

export function WelcomeStep({ onNext }: WelcomeStepProps) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="mb-2 flex size-14 items-center justify-center rounded-2xl bg-primary/10 md:mb-8 md:size-20">
        <GraduationCap className="h-10 w-10 text-primary" />
      </div>

      <DialogTitle className="text-balance text-2xl font-bold tracking-tight text-foreground md:mb-3 md:text-4xl">
        Find Your Perfect Course
      </DialogTitle>
      <p className="max-w-md text-pretty text-sm leading-relaxed text-muted-foreground md:mb-10 md:mb-5 md:text-lg">
        Answer a few quick questions and we will match you with university and
        college courses tailored just for you.
      </p>

      <div className="mb-5 grid w-full max-w-sm gap-4 md:mb-10">
        {[
          {
            icon: CheckCheck,
            label: "Your Marks",
            desc: "How you've performed",
          },
          { icon: Sparkles, label: "Your Interests", desc: "What excites you" },
          {
            icon: Briefcase,
            label: "Career Goals",
            desc: "Where you want to go",
          },
          {
            icon: MapPin,
            label: "Study Location",
            desc: "Where you want to be",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 text-left"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <item.icon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">
                {item.label}
              </p>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <Button
        size="lg"
        className="w-full max-w-sm rounded-xl text-base font-semibold"
        onClick={onNext}
      >
        {"Let's Get Started"}
      </Button>
      <p className="mt-3 text-xs text-muted-foreground">
        Takes about 2 minutes
      </p>
    </div>
  );
}
