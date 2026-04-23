"use client";

import { useEffect, useState } from "react";
import { PartyPopper, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { api } from "@/trpc/react";
import confetti from "canvas-confetti";

interface CompleteStepProps {
  onClose: () => void;
}

export function CompleteStep({ onClose }: CompleteStepProps) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setProgress(30), 400);
    const timer2 = setTimeout(() => setProgress(60), 900);
    const timer3 = setTimeout(() => setProgress(85), 1400);
    const timer4 = setTimeout(() => setProgress(100), 1800);
    const timer5 = setTimeout(() => {
      setDone(true);
      // Trigger confetti animation
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    }, 2200);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      clearTimeout(timer5);
    };
  }, []);

  if (!done) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="mb-6 h-12 w-12 animate-spin text-primary" />
        <h2 className="mb-2 text-xl font-bold text-foreground">
          Finding your perfect matches...
        </h2>
        <p className="mb-6 text-sm text-muted-foreground">
          Analyzing thousands of courses
        </p>
        <Progress value={progress} className="h-2 w-64" />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center text-center">
      <div className="mb-6 flex items-center justify-center rounded-2xl bg-accent/20">
        <PartyPopper className="size-48 text-secondary" />
      </div>

      <h2 className="mb-2 text-balance text-2xl font-bold tracking-tight text-foreground md:text-3xl">
        {"You're all set!"}
      </h2>
      <p className="mb-8 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
        {`We've found courses that match your profile. Ready to explore your personalised recommendations?`}
      </p>

      <Button onClick={onClose} size="lg">
        View Courses & Universities
      </Button>
    </div>
  );
}
