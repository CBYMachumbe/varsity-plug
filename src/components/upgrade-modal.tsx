"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { api } from "@/trpc/react";
import { Check, Sparkles } from "lucide-react";

const BENEFITS = [
  "Full course match list with personalised fit scores",
  "See courses you're close to qualifying for",
  "Application deadline reminders with direct apply links",
  "Downloadable PDF report to share with your school or parents",
];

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

export const UpgradeModal = ({ trigger }: { trigger: React.ReactNode }) => {
  const initiateMutation = api.subscription.initiate.useMutation({
    onSuccess: ({ url, payload }) => submitToPayFast(url, payload),
  });

  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="size-5 text-amber-500" />
            Unlock Premium
          </DialogTitle>
          <DialogDescription>
            Get the full picture for R{process.env.NEXT_PUBLIC_PREMIUM_PRICE_ZAR}/year — less than R{Math.ceil(Number(process.env.NEXT_PUBLIC_PREMIUM_PRICE_ZAR) / 12)}/month.
          </DialogDescription>
        </DialogHeader>

        <ul className="space-y-3 py-2">
          {BENEFITS.map((benefit) => (
            <li key={benefit} className="flex items-start gap-2.5 text-sm">
              <Check className="mt-0.5 size-4 shrink-0 text-green-500" />
              {benefit}
            </li>
          ))}
        </ul>

        <Button
          className="w-full bg-amber-600 text-white hover:bg-amber-700 dark:bg-amber-500 dark:hover:bg-amber-400"
          onClick={() => initiateMutation.mutate()}
          disabled={initiateMutation.isPending}
        >
          <Sparkles className="mr-2 size-4" />
          {initiateMutation.isPending ? "Redirecting to PayFast…" : `Upgrade — R${process.env.NEXT_PUBLIC_PREMIUM_PRICE_ZAR}/year`}
        </Button>
      </DialogContent>
    </Dialog>
  );
};
