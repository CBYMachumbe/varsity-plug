"use client";

import { ForwardRefExoticComponent, RefAttributes, useState } from "react";
import { Button, ButtonProps } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/app/components/ui/dialog";
import { Label } from "@/app/components/ui/label";
import { Calculator } from "lucide-react";

const APSCalculatorButton = (props: ButtonProps) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  return (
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
        <div className="grid gap-4 py-4">
          {[
            "English",
            "Mathematics",
            "Physical Science",
            "Life Sciences",
            "Geography",
            "History",
          ].map((subject) => (
            <div key={subject} className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor={subject} className="text-right">
                {subject}
              </Label>
              <Input
                id={subject}
                className="col-span-3"
                placeholder="Enter grade (e.g., 80)"
              />
            </div>
          ))}
        </div>
        <Button onClick={() => setIsDialogOpen(false)}>
          Calculate and View Results
        </Button>
      </DialogContent>
    </Dialog>
  );
};

export default APSCalculatorButton;
