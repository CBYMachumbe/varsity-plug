import { useState } from "react";
import { Button } from "@/components/ui/button";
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
} from "@/components/ui/dialog";
import { api } from "@/trpc/react";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

type CreateOrUpdateGradeFormProps = {
  isModalOpen: boolean;
  setIsModalOpen: (open: boolean) => void;
};

export const CreateOrUpdateGradeForm = ({
  isModalOpen,
  setIsModalOpen,
}: CreateOrUpdateGradeFormProps) => {
  const { data: learner } = api.learner.getLearner.useQuery();
  const { data: grades } = api.grade.getGrades.useQuery();
  const { invalidate: invalidateLearnerData } =
    api.useUtils().learner.getLearner;
  const { data: learnerGradeData } =
    api.leanerGrade.getLearnerGrades.useQuery();

  const { mutateAsync: updateLearnerGrade } =
    api.learner.updateLearnerGrade.useMutation();
  const { mutateAsync: createLearnerGrade } =
    api.learner.createLearnerGrade.useMutation();

  const [selectedGrade, setSelectedGrade] = useState<string>(
    learnerGradeData?.[0]?.gradeId ?? "",
  );

  const handleSaveGrade = async () => {
    if (!learner?.gradeId) {
      await createLearnerGrade({
        leanerId: learner?.leanerId ?? "",
        scoreId: learner?.scoreId ?? "",
        gradeId: selectedGrade,
      });
    }
    await updateLearnerGrade({
      leanerId: learner?.leanerId ?? "",
      gradeId: selectedGrade,
    });

    invalidateLearnerData();
    toast.success("Grade updated successfully");
    setIsModalOpen(false);
  };
  return (
    <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
      {/* <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Edit className="mr-2 h-4 w-4" />
          Update Grade
        </Button>
      </DialogTrigger> */}
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Update Grade</DialogTitle>
          <DialogDescription>
            Select your current grade to update your APS calculation.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="grade">Grade</Label>
            <Select value={selectedGrade} onValueChange={setSelectedGrade}>
              <SelectTrigger id="grade">
                <SelectValue placeholder="Select grade" />
              </SelectTrigger>
              <SelectContent>
                {grades?.map((grade) => (
                  <SelectItem key={grade.gradeId} value={grade.gradeId}>
                    {grade.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsModalOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSaveGrade}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
