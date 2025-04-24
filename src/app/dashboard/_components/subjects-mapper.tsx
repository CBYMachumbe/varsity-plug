import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Edit } from "lucide-react";
import { subjectOptions } from "../data";
import { Label } from "@/components/ui/label";

export const SubjectsMapper = ({
  isModalOpen,
  setIsModalOpen,
}: {
  isModalOpen: boolean;
  setIsModalOpen: (open: boolean) => void;
}) => {
  const [grades, setGrades] = useState({
    "Home Language": { subject: "English", grade: 75 },
    "First Additional Language": { subject: "Afrikaans", grade: 70 },
    Mathematics: { subject: "Mathematics", grade: 80 },
    "Life Orientation": { subject: "Life Orientation", grade: 85 },
    "Subject 1": { subject: "Physical Sciences", grade: 78 },
    "Subject 2": { subject: "Life Sciences", grade: 82 },
    "Subject 3": { subject: "Geography", grade: 76 },
  });

  const updateSubject = (category, subject) => {
    setGrades((prev) => ({
      ...prev,
      [category]: { ...prev[category], subject },
    }));
  };

  const updateGrade = (category, grade) => {
    setGrades((prev) => ({
      ...prev,
      [category]: { ...prev[category], grade: Number(grade) },
    }));
  };

  return (
    <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Edit className="mr-2 h-4 w-4" />
          Edit Subjects
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Update Your Grades</DialogTitle>
          <DialogDescription>
            Select your subjects and enter your grades. Click save when
            you&apos;re done.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          {Object.entries(grades).map(([category, { subject, grade }]) => (
            <div key={category} className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">
                {category === "First Additional Language"
                  ? `First Add'l Language`
                  : category}
              </Label>
              <Select
                value={subject}
                onValueChange={(value) => updateSubject(category, value)}
              >
                <SelectTrigger className="col-span-2">
                  <SelectValue placeholder="Select subject" />
                </SelectTrigger>
                <SelectContent>
                  {subjectOptions[category].map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input
                type="number"
                value={grade}
                onChange={(e) => updateGrade(category, e.target.value)}
                className="col-span-1"
                min="0"
                max="100"
              />
            </div>
          ))}
        </div>
        <DialogFooter>
          <Button onClick={() => setIsModalOpen(false)}>Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
