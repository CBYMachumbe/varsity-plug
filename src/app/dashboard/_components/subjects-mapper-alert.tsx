import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertTriangle } from "lucide-react";
import { SubjectsMapper } from "./subjects-mapper";

export const SubjectsPlaceholder = ({ mapped }: { mapped: boolean }) =>
  !mapped && (
    <Alert variant="default" className="my-6">
      <AlertTriangle className="h-4 w-4" />
      <AlertTitle>Your recommendations can be more accurate!</AlertTitle>
      <AlertDescription>
        <p className="mb-2">
          Map your subjects to get personalized university and course
          recommendations based on your specific grades and interests.
        </p>
        <SubjectsMapper mapperLabel="Map Your Subjects Now" />
      </AlertDescription>
    </Alert>
  );
