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
  Clock,
  AlertTriangle,
  XCircle,
  UserPlus,
  UserX,
  Cpu,
  Star,
  MapPin,
  Activity,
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

function SectionHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mb-4">
      <h2 className="text-base font-semibold">{title}</h2>
      {description && (
        <p className="text-xs text-muted-foreground">{description}</p>
      )}
    </div>
  );
}

function FunnelStep({
  step,
  label,
  count,
  total,
  dropOff,
}: {
  step: number;
  label: string;
  count: number;
  total: number;
  dropOff: number | null;
}) {
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;

  return (
    <div className="flex items-center gap-4">
      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
        {step}
      </span>
      <div className="flex-1">
        <div className="mb-1 flex items-center justify-between text-sm">
          <span className="font-medium">{label}</span>
          <span className="text-muted-foreground">
            {count.toLocaleString()} <span className="text-xs">({pct}%)</span>
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
        {dropOff !== null && dropOff > 0 && (
          <p className="mt-0.5 text-xs text-red-500">
            ↓ {dropOff.toLocaleString()} dropped off from previous step
          </p>
        )}
      </div>
    </div>
  );
}

function HorizontalRankList({
  items,
  emptyLabel,
}: {
  items: { label: string; count: number }[];
  emptyLabel: string;
}) {
  const max = Math.max(...items.map((i) => i.count), 1);

  if (items.length === 0) {
    return (
      <p className="py-4 text-center text-xs text-muted-foreground">
        {emptyLabel}
      </p>
    );
  }

  return (
    <div className="space-y-2">
      {items.map((item) => (
        <div key={item.label} className="flex items-center gap-3">
          <span className="w-28 truncate text-xs text-muted-foreground">
            {item.label}
          </span>
          <div className="flex flex-1 items-center gap-2">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary/70"
                style={{ width: `${Math.round((item.count / max) * 100)}%` }}
              />
            </div>
            <span className="w-6 text-right text-xs font-medium">
              {item.count}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default async function AdminDashboard() {
  const [metrics, userGrowth, funnel, subHealth, productUsage] =
    await Promise.all([
      api.analytics.revenueMetrics(),
      api.analytics.userGrowthMetrics(),
      api.analytics.funnelMetrics(),
      api.analytics.subscriptionHealthMetrics(),
      api.analytics.productUsageMetrics(),
    ]);

  return (
    <main className="mx-auto max-w-5xl space-y-12 px-6 py-10">
      <div>
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <p className="text-sm text-muted-foreground">Revenue & product overview</p>
      </div>

      {/* ── Revenue ── */}
      <section>
        <SectionHeader title="Revenue" />
        <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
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

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BarChart3 className="size-4 text-muted-foreground" />
                <CardTitle className="text-sm font-medium">
                  New Subscriptions — Last 4 Weeks
                </CardTitle>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold">
                  {metrics.periodTotal}
                </span>
                {metrics.prevPeriodTotal > 0 && (() => {
                  const delta = metrics.periodTotal - metrics.prevPeriodTotal;
                  const pct = Math.round(Math.abs(delta / metrics.prevPeriodTotal) * 100);
                  return (
                    <span
                      className={`flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-medium ${
                        delta >= 0
                          ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                          : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                      }`}
                    >
                      {delta >= 0 ? (
                        <TrendingUp className="size-3" />
                      ) : (
                        <TrendingDown className="size-3" />
                      )}
                      {pct}% vs prior 4 wks
                    </span>
                  );
                })()}
              </div>
            </div>
            <CardDescription>
              Each bar is one Monday–Sunday week (current week may be partial)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <WeeklyBar weeks={metrics.newSubscriptionsByWeek} />
          </CardContent>
        </Card>
      </section>

      {/* ── Subscription Health ── */}
      <section>
        <SectionHeader
          title="Subscription Health"
          description="Renewal risk and lost revenue signals"
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard
            title="Expiring in 30 Days"
            value={subHealth.expiringSoonCount.toLocaleString()}
            description="Active subs near renewal"
            icon={Clock}
            trend={subHealth.expiringSoonCount > 0 ? "down" : "neutral"}
          />
          <StatCard
            title="Revenue at Risk"
            value={formatRands(subHealth.revenueAtRisk)}
            description={`Expiring subs × R${process.env.NEXT_PUBLIC_PREMIUM_PRICE_ZAR}`}
            icon={AlertTriangle}
            trend={subHealth.revenueAtRisk > 0 ? "down" : "neutral"}
          />
          <StatCard
            title="Expired, Not Renewed"
            value={subHealth.expiredNotRenewedCount.toLocaleString()}
            description="Lost revenue signal"
            icon={XCircle}
            trend={subHealth.expiredNotRenewedCount > 0 ? "down" : "neutral"}
          />
        </div>
      </section>

      {/* ── User Growth ── */}
      <section>
        <SectionHeader
          title="User Growth"
          description="Signup trend and onboarding progress"
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <StatCard
            title="Active Users"
            value={metrics.totalUsers.toLocaleString()}
            description="Registered, not deleted"
            icon={Users}
            trend="neutral"
          />
          <StatCard
            title="Free Users"
            value={(metrics.totalUsers - metrics.premiumUsers).toLocaleString()}
            description="Not yet converted"
            icon={UserPlus}
            trend="neutral"
          />
          <StatCard
            title="Profile Complete"
            value={userGrowth.profileCompletionCount.toLocaleString()}
            description="Grades + preferences set"
            icon={Activity}
            trend="neutral"
          />
          <StatCard
            title="Deleted Accounts"
            value={userGrowth.deletedAccountsTotal.toLocaleString()}
            description={`${userGrowth.deletedAccountsLast30Days} in the last 30 days`}
            icon={UserX}
            trend={userGrowth.deletedAccountsLast30Days > 0 ? "down" : "neutral"}
          />
        </div>

        <div className="mt-4">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <BarChart3 className="size-4 text-muted-foreground" />
                <CardTitle className="text-sm font-medium">
                  New Signups — Last 8 Weeks
                </CardTitle>
              </div>
              <CardDescription>Each bar represents one calendar week</CardDescription>
            </CardHeader>
            <CardContent>
              {userGrowth.weeklySignups.length === 0 ? (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  No signup data available.
                </p>
              ) : (
                <WeeklyBar weeks={userGrowth.weeklySignups} />
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* ── Conversion Funnel ── */}
      <section>
        <SectionHeader
          title="Conversion Funnel"
          description="Where users drop off: Register → Grades → Preferences → Compute → Upgrade"
        />
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-5">
              {funnel.steps.map((step, i) => {
                const prev = i > 0 ? funnel.steps[i - 1]! : null;
                const dropOff =
                  prev !== null ? prev.count - step.count : null;
                return (
                  <FunnelStep
                    key={step.label}
                    step={i + 1}
                    label={step.label}
                    count={step.count}
                    total={funnel.steps[0]!.count}
                    dropOff={dropOff}
                  />
                );
              })}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* ── Product Usage ── */}
      <section>
        <SectionHeader
          title="Product Usage"
          description="Feature adoption and user preference signals"
        />

        {/* Computation stats */}
        <div className="mb-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
          <StatCard
            title="Computations Run"
            value={productUsage.totalComputations.toLocaleString()}
            description="Unique learner profiles computed"
            icon={Cpu}
            trend="neutral"
          />
          <StatCard
            title="Stale Results"
            value={`${productUsage.staleRate}%`}
            description={`${productUsage.staleCount} of ${productUsage.totalComputations} are stale`}
            icon={Activity}
            trend={productUsage.staleRate > 30 ? "down" : "neutral"}
          />
        </div>

        {/* APS Distribution */}
        <div className="mb-4">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <BarChart3 className="size-4 text-muted-foreground" />
                <CardTitle className="text-sm font-medium">
                  APS Score Distribution
                </CardTitle>
              </div>
              <CardDescription>
                Breakdown of users by APS score range
              </CardDescription>
            </CardHeader>
            <CardContent>
              {productUsage.apsDistribution.every((b) => b.count === 0) ? (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  No APS data yet.
                </p>
              ) : (
                <WeeklyBar weeks={productUsage.apsDistribution} />
              )}
            </CardContent>
          </Card>
        </div>

        {/* Top careers / interests / cities */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Star className="size-4 text-muted-foreground" />
                <CardTitle className="text-sm font-medium">
                  Top Careers
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <HorizontalRankList
                items={productUsage.topCareers}
                emptyLabel="No career data yet"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Star className="size-4 text-muted-foreground" />
                <CardTitle className="text-sm font-medium">
                  Top Interests
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <HorizontalRankList
                items={productUsage.topInterests}
                emptyLabel="No interest data yet"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <MapPin className="size-4 text-muted-foreground" />
                <CardTitle className="text-sm font-medium">
                  Top Cities
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <HorizontalRankList
                items={productUsage.topCities}
                emptyLabel="No city preference data yet"
              />
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
