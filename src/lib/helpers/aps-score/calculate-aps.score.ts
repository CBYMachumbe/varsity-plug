import { subjectCategories } from "@/server/db/schema/subjects";
import { mapNSCMarkToLevel } from "./map-nsc-mark-to-level";

type Subject = {
  category: string;
  mark: number;
};

const LO_CATEGORY = subjectCategories[3]; // "Life Orientation"

export const calculateAPSScore = (subjects: Subject[]) => {
  return subjects
    .map((subject) => {
      if (subject.category === LO_CATEGORY) {
        return mapNSCMarkToLevel(subject.mark) / 2;
      }
      return mapNSCMarkToLevel(subject.mark);
    })
    .reduce((sum, mark) => sum + mark);
};
