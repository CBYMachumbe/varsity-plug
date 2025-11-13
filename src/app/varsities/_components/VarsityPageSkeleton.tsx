import { Skeleton } from "@/components/ui/skeleton";
import React from "react";

export const VarsityPageSkeleton = () => {
  return (
    <div className="flex flex-col md:mx-10">
      <div className="relative h-[200px] w-full md:mt-2">
        <Skeleton className="dark:from-green absolute inset-0 bg-black/10 bg-opacity-50 bg-gradient-to-t from-background from-10% dark:to-white/10 md:rounded-md" />
      </div>
      <div className="container mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <div className="-mt-28 mb-6 flex flex-col md:flex-row md:items-end">
          <div className="z-10 mb-4 h-full flex-shrink-0 md:mb-0 md:mr-4">
            <Skeleton className="size-32 rounded-full" />
          </div>
          <div className="text- z-10 flex-grow">
            <Skeleton className="h-4 w-[250px]" />
            <div className="mt-2 flex flex-wrap items-center text-sm">
              <Skeleton className="mr-4 h-4 w-[100px]" />
              <Skeleton className="h-4 w-[50px]" />
            </div>
          </div>
        </div>
        <Skeleton className="mb-4 h-52 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    </div>
  );
};
