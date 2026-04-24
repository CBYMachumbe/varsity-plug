"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { api } from "@/trpc/react";
import { CalendarClock, ExternalLink, Lock, Sparkles } from "lucide-react";

function submitToPayFast(url: string, payload: Record<string, string>) {
  const form = document.createElement("form");
  form.method = "POST";
  form.action = url;
  Object.entries(payload).forEach(([key, value]) => {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = key;
    input.value = value;
    form.appendChild(input);
  });
  document.body.appendChild(form);
  form.submit();
}

export const DeadlineRemindersCard = () => {
  const { data, isLoading } = api.compute.deadlineReminders.useQuery();
  const initiateMutation = api.subscription.initiate.useMutation({
    onSuccess: ({ url, payload }) => submitToPayFast(url, payload),
  });

  const handleUpgrade = () => initiateMutation.mutate();
  const upgrading = initiateMutation.isPending;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div>
          <CardTitle className="flex items-center gap-2">
            <CalendarClock className="size-5" />
            Application Deadlines
          </CardTitle>
          <CardDescription>
            Closing dates for varsities you qualify for
          </CardDescription>
        </div>
        {data?.isPremium && (
          <Badge variant="secondary" className="shrink-0">
            <Sparkles className="mr-1 size-3" /> Premium
          </Badge>
        )}
      </CardHeader>

      <CardContent>
        {isLoading ? (
          <DeadlinesSkeleton />
        ) : !data?.isPremium ? (
          <LockedState onUpgrade={handleUpgrade} upgrading={upgrading} />
        ) : data.deadlines.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No upcoming deadlines found. Run your course match first.
          </p>
        ) : (
          <ul className="space-y-3">
            {data.deadlines.map((d) => (
              <li
                key={d.varsityId}
                className="flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{d.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {d.isOpen
                      ? `Closes ${new Date(d.applicationEndDate).toLocaleDateString("en-ZA", { day: "numeric", month: "short", year: "numeric" })}`
                      : "Applications closed"}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <Badge
                    variant={
                      !d.isOpen
                        ? "secondary"
                        : d.daysRemaining <= 14
                          ? "destructive"
                          : d.daysRemaining <= 30
                            ? "outline"
                            : "outline"
                    }
                    className={
                      d.isOpen && d.daysRemaining > 30
                        ? "border-green-200 bg-green-50 text-green-700 dark:border-green-900 dark:bg-green-950/30 dark:text-green-400"
                        : ""
                    }
                  >
                    {!d.isOpen
                      ? "Closed"
                      : d.daysRemaining === 0
                        ? "Today"
                        : `${d.daysRemaining}d left`}
                  </Badge>

                  {d.isOpen && (
                    <a
                      href={d.applicationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="ghost" size="icon" className="size-7">
                        <ExternalLink className="size-3.5" />
                        <span className="sr-only">Apply at {d.name}</span>
                      </Button>
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
};

const LockedState = ({
  onUpgrade,
  upgrading,
}: {
  onUpgrade: () => void;
  upgrading: boolean;
}) => (
  <div className="flex flex-col items-center gap-3 py-6 text-center">
    <div className="flex size-10 items-center justify-center rounded-full bg-muted">
      <Lock className="size-4 text-muted-foreground" />
    </div>
    <div>
      <p className="text-sm font-medium">Premium feature</p>
      <p className="mt-1 max-w-xs text-xs text-muted-foreground">
        See application closing dates for every varsity you qualify for, with
        direct links to apply.
      </p>
    </div>
    <Button
      size="sm"
      variant="outline"
      onClick={onUpgrade}
      disabled={upgrading}
    >
      <Sparkles className="mr-2 size-3.5" />
      {upgrading ? "Redirecting…" : "Unlock — R79/year"}
    </Button>
  </div>
);

const DeadlinesSkeleton = () => (
  <div className="space-y-3">
    {Array.from({ length: 4 }).map((_, i) => (
      <div key={i} className="flex items-center justify-between">
        <div className="space-y-1.5">
          <Skeleton className="h-3.5 w-32" />
          <Skeleton className="h-3 w-24" />
        </div>
        <Skeleton className="h-6 w-16 rounded-full" />
      </div>
    ))}
  </div>
);
