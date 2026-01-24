import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

type VarsityCardProps = {
  varsity?: {
    alias: string;
    type: string;
    name: string;
    description: string;
    varsityId: string;
    avatar: string;
    banner: string;
    location: string;
    hue: string;
    isPublic: boolean;
    website: string;
    applicationStartDate: Date;
    applicationEndDate: Date;
    applicationUrl: string;
  };
};

export const VarsityCard = ({ varsity }: VarsityCardProps) => {
  return (
    <Link href={`/varsities/${varsity?.alias}`} key={varsity?.varsityId}>
      <Card className="border transition-shadow duration-200 hover:shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Avatar
              className={`size-8 rounded-full border-4 border-[${varsity?.hue}] mr-2 text-[8px]`}
            >
              <AvatarImage src={varsity?.avatar} />
              <AvatarFallback>{varsity?.alias.toUpperCase()}</AvatarFallback>
            </Avatar>
            {varsity?.name}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">{varsity?.location}</p>
        </CardContent>
      </Card>
    </Link>
  );
};
