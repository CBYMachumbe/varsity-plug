"use client";

import { type FormEvent, useState } from "react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Calculator } from "lucide-react";
import { APScoreDisplay } from "./ap-score-display";

type Subject = {
  id: string;
  name: string;
  mark: number;
};

const defaultSubjects: Subject[] = [
  { id: "HL", name: "Home Language", mark: 0 },
  { id: "FAL", name: "First Add'l Language", mark: 0 },
  { id: "MATH", name: "Math", mark: 0 },
  { id: "LO", name: "Life Orientation", mark: 0 },
  { id: "S1", name: "Subject 1", mark: 0 },
  { id: "S2", name: "Subject 2", mark: 0 },
  { id: "S3", name: "Subject 3", mark: 0 },
];

const mapNSCMarkToLevel = (mark: number) => {
  if (mark >= 80) {
    return 7;
  } else if (mark >= 70 && mark <= 79) {
    return 6;
  } else if (mark >= 60 && mark <= 69) {
    return 5;
  } else if (mark >= 50 && mark <= 59) {
    return 4;
  } else if (mark >= 40 && mark <= 49) {
    return 3;
  } else if (mark >= 30 && mark <= 39) {
    return 2;
  } else if (mark <= 29) {
    return 1;
  }
  return 0;
};

const APSCalculatorButton = (props: ButtonProps) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isResultsDialogOpen, setIsResultsDialogOpen] = useState(false);
  const [subjects, setSubjects] = useState<Subject[]>(defaultSubjects);
  const [score, setScore] = useState(0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const totalScore = subjects
      .map((subject) => {
        if (subject.id === "LO") {
          return mapNSCMarkToLevel(subject.mark) / 2;
        }
        return mapNSCMarkToLevel(subject.mark);
      })
      .reduce((sum, mark) => sum + mark);

    setIsDialogOpen(false);
    setIsResultsDialogOpen(true);
    setScore(totalScore);

    localStorage.setItem("subjects", JSON.stringify(subjects));
    localStorage.setItem("score", JSON.stringify(totalScore));
  };

  return (
    <>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogTrigger asChild>
          <Button {...props}>
            <Calculator className="mr-2 size-5" />
            Calculate Your APS Score
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Calculate Your APS Score</DialogTitle>
            <DialogDescription>
              Enter your subject grades to calculate your Admission Point Score
              (APS).
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4 py-4">
              {subjects.map((subject, index) => (
                <div
                  key={subject.id}
                  className="grid grid-cols-5 items-center gap-4"
                >
                  <Label htmlFor={subject.id} className="col-span-2 text-right">
                    {subject.name}
                  </Label>
                  <Input
                    id={subject.id}
                    onChange={(e) => {
                      setSubjects((currentSubs) => {
                        currentSubs[index]!.mark = Number(e.target.value);
                        return [...currentSubs];
                      });
                    }}
                    className="col-span-3"
                    placeholder="Enter mark (e.g., 80)"
                    type="number"
                    min="0"
                    max="100"
                    required
                  />
                </div>
              ))}
              <Button type="submit">
                <Calculator className="mr-2 size-5" />
                Calculate and View Results
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
      <APScoreDisplay
        score={score}
        open={isResultsDialogOpen}
        setOpen={setIsResultsDialogOpen}
      />
    </>
  );
};

export default APSCalculatorButton;
