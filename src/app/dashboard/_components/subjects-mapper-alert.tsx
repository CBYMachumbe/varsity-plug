"use client";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertTriangle } from "lucide-react";
import { SubjectsMapper } from "./subjects-mapper";
import { getStoredSubjects } from "@/lib/helpers/aps-score";
import { useMemo } from "react";
import { SubjectsMapperDialog } from "./subjects-mapper-dialog";

type SubjectsPlaceholderProps = {
  hasSubjects: boolean;
};

export const SubjectsPlaceholder = ({
  hasSubjects,
}: SubjectsPlaceholderProps) => {
  const storedStoreSubjects = getStoredSubjects();
  const showAlert = useMemo(() => {
    return (
      !hasSubjects && storedStoreSubjects && storedStoreSubjects.length > 0
    );
  }, [hasSubjects, storedStoreSubjects]);
  return (
    showAlert && (
      <Alert variant="default" className="my-6">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Your recommendations can be more accurate!</AlertTitle>
        <AlertDescription>
          <p className="mb-2">
            Map your subjects to get personalized university and course
            recommendations based on your specific grades and interests.
          </p>
          <SubjectsMapperDialog mapperLabel="Map Your Subjects Now" />
        </AlertDescription>
      </Alert>
    )
  );
};
