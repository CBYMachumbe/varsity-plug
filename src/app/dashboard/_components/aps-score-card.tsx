import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { api } from "@/trpc/react";
import { Edit, MoreVertical, Sparkles } from "lucide-react";
import { CreateOrUpdateGradeForm } from "./APSScoreCard/CreateOrUpdateGrade.form";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useMemo, useState } from "react";

const MAX_APS_SCORE = 42;

export const APSScoreCard = () => {
  const { data } = api.learner.getLearner.useQuery();
  const [isUpdateGradeDialogOpen, setIsGradeDialogOpen] = useState(false);
  const score = data?.score?.score ?? 0;
  const showGrade = useMemo(() => {
    return data?.grade?.label !== "No Grade";
  }, [data?.grade]);
  const gradeDescription = useMemo(
    () =>
      showGrade
        ? `Based on your current grade ${data?.grade?.label} marks`
        : "Based on your current marks",
    [data?.grade, showGrade],
  );

  return (
    <Card className="relative flex flex-col justify-between">
      <CardHeader className="z-10 flex flex-row items-center justify-between space-y-0 pb-2">
        <div>
          <CardTitle>Your APS Score</CardTitle>
          <CardDescription>{gradeDescription}</CardDescription>
        </div>
        <APSScoreCardOptions setIsGradeDialogOpen={setIsGradeDialogOpen} />
      </CardHeader>
      <div className="absolute right-0 top-4">
        <Sparkles className="m-8 size-32 text-secondary" />
      </div>
      <CardContent className="z-10">
        <div className="mb-2 text-5xl font-bold">
          <span className="!text-9xl text-primary">{score}</span> /
          {MAX_APS_SCORE}
        </div>
        <Progress value={(score / MAX_APS_SCORE) * 100} className="w-full" />
      </CardContent>
      <CreateOrUpdateGradeForm
        isModalOpen={isUpdateGradeDialogOpen}
        setIsModalOpen={setIsGradeDialogOpen}
      />
    </Card>
  );
};

type APSScoreCardOptionsProps = {
  setIsGradeDialogOpen: (open: boolean) => void;
};

const APSScoreCardOptions = ({
  setIsGradeDialogOpen,
}: APSScoreCardOptionsProps) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <MoreVertical className="h-4 w-4" />
          <span className="sr-only">Open APS Score Card Menu Options</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setIsGradeDialogOpen(true)}>
          <Edit className="mr-2 size-4" />
          Update Grade
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
