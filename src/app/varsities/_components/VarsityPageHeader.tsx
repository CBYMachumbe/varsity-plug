import React, { Fragment } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, School, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import clsx from "clsx";
import { type AppRouter } from "@/server/api/root";
import { type inferRouterOutputs } from "@trpc/server";

type VarsityPageHeaderProps = {
  varsity?: inferRouterOutputs<AppRouter>["varsity"]["getVarsityByAlias"];
};

export const VarsityPageHeader = ({ varsity }: VarsityPageHeaderProps) => {
  if (!varsity) return null;
  const varsityType = varsity.isPublic ? "Public" : "Private";
  const varsityHue = varsity.hue;

  return (
    <Fragment>
      <div className="-mt-28 mb-6 flex flex-col md:flex-row md:items-end">
        <div className="z-10 mb-4 h-full flex-shrink-0 md:mb-0 md:mr-4">
          <Avatar
            className={`size-32 rounded-full border-4 border-[${varsityHue}] font-bold`}
          >
            <AvatarImage src={varsity.avatar} />
            <AvatarFallback>{varsity.alias.toUpperCase()}</AvatarFallback>
          </Avatar>
        </div>
        <div className="text- z-10 flex-grow">
          <h1 className="text-3xl font-bold md:text-4xl">{varsity.name}</h1>
          <div className="mt-2 flex flex-wrap items-center text-sm">
            <div className="mb-2 mr-4 flex items-center">
              <MapPin color={varsityHue} className="mr-2 h-4 w-4" />
              {varsity.location}
            </div>
            <div className="mb-2 mr-4 flex items-center">
              <School color={varsityHue} className="mr-2 h-4 w-4" />
              {varsityType}
            </div>
            <div className="mb-2 flex items-center">
              <Calendar color={varsityHue} className="mr-1 h-4 w-4" />
              {`Application: ${new Date(varsity.applicationStartDate).toLocaleDateString()} - ${new Date(varsity.applicationEndDate).toLocaleDateString()}`}
            </div>
          </div>
        </div>
      </div>
      <Card className="mb-6">
        <CardContent className="p-6">
          <p>{varsity.description}</p>
          <div className="mt-4">
            <Badge variant="outline" className={`mr-2 border-[${varsityHue}]`}>
              {varsityType}
            </Badge>
            <Badge variant="outline" className={`border-[${varsityHue}]`}>
              Applications Open
            </Badge>
          </div>
        </CardContent>
      </Card>
    </Fragment>
  );
};

export const VarsityPageBanner = ({ hue }: { hue?: string }) => {
  const bannerClasses = clsx(
    `absolute inset-0 bg-opacity-50 bg-gradient-to-t from-background from-10% dark:from-green md:rounded-md`,
    hue ? `to-[${hue}] dark:to-[${hue}]` : "to-primary dark:to-primary",
  );

  return (
    <div className="relative h-[200px] w-full md:mt-2">
      <div className={bannerClasses} />
    </div>
  );
};
