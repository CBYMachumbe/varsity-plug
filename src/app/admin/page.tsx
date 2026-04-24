import { api } from "@/trpc/server";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Users,
  CreditCard,
  TrendingUp,
  TrendingDown,
  BadgeDollarSign,
  BarChart3,
} from "lucide-react";

function formatRands(amount: number) {
  return `R${amount.toLocaleString("en-ZA")}`;
}

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
}: {
  title: string;
  value: string;
  description: string;
  icon: React.ElementType;
  trend?: "up" | "down" | "neutral";
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className="size-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-bold">{value}</p>
        <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
          {trend === "up" && <TrendingUp className="size-3 text-green-500" />}
          {trend === "down" && <TrendingDown className="size-3 text-red-500" />}
          {description}
        </p>
      </CardContent>
    </Card>
  );
}

function WeeklyBar({
  weeks,
}: {
  weeks: { label: string; count: number }[];
}) {
  const max = Math.max(...weeks.map((w) => w.count), 1);

  return (
    <div className="flex h-32 items-end gap-3">
      {weeks.map((w) => (
        <div key={w.label} className="flex flex-1 flex-col items-center gap-1">
          <span className="text-xs font-medium text-foreground">{w.count}</span>
          <div
            className="w-full rounded-t-sm bg-primary"
            style={{ height: `${Math.max((w.count / max) * 100, 4)}%` }}
          />
          <span className="text-xs text-muted-foreground">{w.label}</span>
        </div>
      ))}
    </div>
  );
}

export default async function AdminDashboard() {
  const metrics = await api.analytics.revenueMetrics();

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <p className="text-sm text-muted-foreground">Revenue overview</p>
      </div>

      {/* Stat cards */}
      <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        <StatCard
          title="Active Subscriptions"
          value={metrics.activeSubscriptions.toLocaleString()}
          description="Current paying users"
          icon={CreditCard}
          trend="neutral"
        />
        <StatCard
          title="ARR"
          value={formatRands(metrics.arr)}
          description="Annual recurring revenue"
          icon={BadgeDollarSign}
          trend="neutral"
        />
        <StatCard
          title="MRR"
          value={formatRands(metrics.mrr)}
          description="Monthly recurring revenue"
          icon={TrendingUp}
          trend="neutral"
        />
        <StatCard
          title="Conversion Rate"
          value={`${metrics.conversionRate}%`}
          description={`${metrics.premiumUsers} of ${metrics.totalUsers} users`}
          icon={Users}
          trend={metrics.conversionRate >= 10 ? "up" : "neutral"}
        />
        <StatCard
          title="Churn (30d)"
          value={`${metrics.churnRate}%`}
          description={`${metrics.churnedLast30Days} lost this period`}
          icon={TrendingDown}
          trend={metrics.churnRate > 5 ? "down" : "neutral"}
        />
      </div>

      {/* Weekly new subscriptions */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <BarChart3 className="size-4 text-muted-foreground" />
            <CardTitle className="text-sm font-medium">
              New Subscriptions — Last 4 Weeks
            </CardTitle>
          </div>
          <CardDescription>
            Each bar represents one calendar week
          </CardDescription>
        </CardHeader>
        <CardContent>
          {metrics.newSubscriptionsByWeek.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              No new subscriptions in the last 28 days.
            </p>
          ) : (
            <WeeklyBar weeks={metrics.newSubscriptionsByWeek} />
          )}
        </CardContent>
      </Card>
    </main>
  );
}
