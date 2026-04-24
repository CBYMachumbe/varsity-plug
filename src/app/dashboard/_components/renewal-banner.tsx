"use client";

import { Button } from "@/components/ui/button";
import { api } from "@/trpc/react";
import { AlertTriangle, Sparkles } from "lucide-react";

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

export const RenewalBanner = () => {
  const { data } = api.subscription.status.useQuery();
  const initiateMutation = api.subscription.initiate.useMutation({
    onSuccess: ({ url, payload }) => submitToPayFast(url, payload),
  });

  if (!data?.isPremium || data.daysUntilExpiry === null || data.daysUntilExpiry > 30) {
    return null;
  }

  const days = data.daysUntilExpiry;
  const isExpiringSoon = days <= 7;

  return (
    <div
      className={`mb-6 flex items-center justify-between gap-4 rounded-lg border px-5 py-4 ${
        isExpiringSoon
          ? "border-red-200 bg-red-50 dark:border-red-900/50 dark:bg-red-950/20"
          : "border-amber-200 bg-amber-50 dark:border-amber-900/50 dark:bg-amber-950/20"
      }`}
    >
      <div className="flex items-center gap-3">
        <AlertTriangle
          className={`size-5 shrink-0 ${
            isExpiringSoon
              ? "text-red-600 dark:text-red-400"
              : "text-amber-600 dark:text-amber-400"
          }`}
        />
        <p
          className={`text-sm font-medium ${
            isExpiringSoon
              ? "text-red-900 dark:text-red-200"
              : "text-amber-900 dark:text-amber-200"
          }`}
        >
          {days === 0
            ? "Your Premium expires today"
            : `Your Premium expires in ${days} day${days !== 1 ? "s" : ""}`}
          {" "}— renew to keep access.
        </p>
      </div>
      <Button
        size="sm"
        onClick={() => initiateMutation.mutate()}
        disabled={initiateMutation.isPending}
        className={
          isExpiringSoon
            ? "bg-red-600 text-white hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-400"
            : "bg-amber-600 text-white hover:bg-amber-700 dark:bg-amber-500 dark:hover:bg-amber-400"
        }
      >
        <Sparkles className="mr-2 size-3.5" />
        {initiateMutation.isPending ? "Redirecting…" : `Renew — R${process.env.NEXT_PUBLIC_PREMIUM_PRICE_ZAR}/year`}
      </Button>
    </div>
  );
};
