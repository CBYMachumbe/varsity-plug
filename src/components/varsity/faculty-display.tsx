import {
  Banknote,
  BriefcaseBusiness,
  Brush,
  FolderKanban,
  Group,
  Hammer,
  Library,
  Microscope,
  Scale,
  Sprout,
  Stethoscope,
  Users,
} from "lucide-react";
import { type ElementType } from "react";

type FacultyDisplayProps = {
  facultyName?: string;
  hue?: string;
};

const APP_FACULTIES: Array<{ name: string; Icon: ElementType }> = [
  { name: "Engineering", Icon: Hammer },
  { name: "Health Sciences", Icon: Stethoscope },
  { name: "Economics", Icon: Banknote },
  { name: "Business", Icon: BriefcaseBusiness },
  { name: "Education", Icon: Library },
  { name: "Law", Icon: Scale },
  { name: "Arts", Icon: Brush },
  { name: "Science", Icon: Microscope },
  { name: "Agriculture", Icon: Sprout },
  { name: "Humanities", Icon: Users },
  { name: "Management", Icon: FolderKanban },
  { name: "Engineering and the Built Environment", Icon: Hammer },
  { name: "College of Business and Economics", Icon: BriefcaseBusiness },
  { name: "Art, Design and Architecture", Icon: Brush },
];

export const FacultyDisplay = ({ facultyName, hue }: FacultyDisplayProps) => {
  const faculty = APP_FACULTIES.find((fac) => fac.name === facultyName);
  const Icon = faculty ? faculty.Icon : Group;

  return (
    <p className="mb-2 flex items-center text-sm text-muted-foreground/50">
      <Icon color={hue} className="mr-2 size-4" />
      Faculty of {facultyName}
    </p>
  );
};
