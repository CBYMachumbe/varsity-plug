import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Edit } from "lucide-react";

export const SubjectsPlaceholder = ({
  mapped,
  openMapper,
}: {
  mapped: boolean;
  openMapper: () => void;
}) =>
  !mapped && (
    <Alert variant="default" className="my-6">
      <AlertTriangle className="h-4 w-4" />
      <AlertTitle>Your recommendations can be more accurate!</AlertTitle>
      <AlertDescription>
        <p>
          Map your subjects to get personalized university and course
          recommendations based on your specific grades and interests.
        </p>
        <Button variant="outline" className="mt-2" onClick={openMapper}>
          <Edit className="mr-2 h-4 w-4" />
          Map Your Subjects Now
        </Button>
      </AlertDescription>
    </Alert>
  );
