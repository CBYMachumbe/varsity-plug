"use client";

import { api } from "@/trpc/react";
import { Badge } from "@/components/ui/badge";
import { Sparkles, CheckCircle2, XCircle, Clock } from "lucide-react";

const statusConfig = {
  active: {
    label: "Active",
    icon: CheckCircle2,
    className: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400",
  },
  expired: {
    label: "Expired",
    icon: Clock,
    className: "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400",
  },
  cancelled: {
    label: "Cancelled",
    icon: XCircle,
    className: "bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-400",
  },
};

function formatAmount(cents: number) {
  return `R${(cents / 100).toFixed(2)}`;
}

function formatDate(date: Date) {
  return new Date(date).toLocaleDateString("en-ZA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BillingPage() {
  const { data: history, isLoading } = api.subscription.history.useQuery();
  const { data: status } = api.subscription.status.useQuery();

  return (
    <div className="container mx-auto max-w-3xl px-4 py-10">
      <header className="mb-8 flex flex-col gap-4">
        <h1 className="text-2xl font-bold">Billing</h1>
        <p className="text-sm text-muted-foreground">
          Your subscription status and payment history.
        </p>
      </header>

      {/* Current plan */}
      <section className="mb-6 rounded-xl border border-border bg-card p-6">
        <h2 className="mb-3 text-sm font-semibold">Current Plan</h2>
        {status?.isPremium ? (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-amber-500" />
              <span className="font-medium">Premium</span>
            </div>
            {status.expiresAt && (
              <span className="text-xs text-muted-foreground">
                Renews {formatDate(status.expiresAt)}
              </span>
            )}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            You are on the Free plan.
          </p>
        )}
      </section>

      {/* Payment history */}
      <section className="rounded-xl border border-border bg-card">
        <div className="border-b border-border px-6 py-4">
          <h2 className="text-sm font-semibold">Payment History</h2>
        </div>

        {isLoading ? (
          <div className="px-6 py-8 text-center text-sm text-muted-foreground">
            Loading…
          </div>
        ) : !history?.length ? (
          <div className="px-6 py-8 text-center text-sm text-muted-foreground">
            No payments yet.
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {history.map((sub) => {
              const config =
                statusConfig[sub.status as keyof typeof statusConfig] ??
                statusConfig.expired;
              const Icon = config.icon;

              return (
                <li
                  key={sub.subscriptionId}
                  className="flex items-center justify-between px-6 py-4"
                >
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-medium">
                      Varsity Plug Premium (Annual)
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {formatDate(sub.createdAt)}
                      {sub.paymentReference && (
                        <> · Ref: {sub.paymentReference}</>
                      )}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium">
                      {formatAmount(sub.amount)}
                    </span>
                    <Badge className={config.className}>
                      <Icon className="mr-1 size-3" />
                      {config.label}
                    </Badge>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
