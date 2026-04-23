Monetization Implementation Plan — Varsity Plug

Stack context
Payment gateway: PayFast (SA-native, supports EFT, SnapScan, Capitec Pay)
Database: MySQL + Drizzle ORM
API: tRPC protected procedures
Auth: NextAuth (user session already available)
Phase 1 — Database Schema
1.1 Add plan to user table

In src/server/db/schema/user.ts, add a plan enum column:

plan: varchar("plan", { length: 20 }).default("free").notNull(), // "free" | "premium"
1.2 New subscription table

New file: src/server/db/schema/subscription.ts

subscriptionId, userId (FK), paymentProvider ("payfast"),
status ("active" | "expired" | "cancelled"),
paymentReference, amount (7900 cents = R79),
startDate, expiresAt, createdAt
1.3 Migrate

Run db:generate + db:migrate after schema changes.

Phase 2 — PayFast Integration
2.1 Environment variables

Add to .env and src/env.js:

PAYFAST_MERCHANT_ID=
PAYFAST_MERCHANT_KEY=
PAYFAST_PASSPHRASE=
PAYFAST_SANDBOX=true
2.2 Payment initiation route

New file: src/app/api/payfast/initiate/route.ts

Builds and signs a PayFast form POST payload:

merchant_id, merchant_key, amount=79.00
item_name="Varsity Plug Premium (Annual)"
return_url, cancel_url, notify_url
MD5 signature using passphrase
2.3 ITN webhook handler

New file: src/app/api/payfast/notify/route.ts

On payment completion PayFast posts server-to-server:

Verify ITN signature (MD5 of posted fields + passphrase)
Verify payment_status === "COMPLETE" and amount_gross === "79.00"
Upsert subscription row with expiresAt = now + 365 days
Set user.plan = "premium"
Phase 3 — Feature Gating
3.1 Gate utility

New file: src/lib/helpers/subscription/is-premium.ts

export function isPremium(user: { plan: string }) {
return user.plan === "premium";
}
3.2 premiumProcedure middleware

In src/server/api/trpc.ts:

export const premiumProcedure = protectedProcedure.use(({ ctx, next }) => {
if (ctx.session.user.plan !== "premium") throw new TRPCError({ code: "FORBIDDEN" });
return next();
});
3.3 Gate the compute router

In src/server/api/routers/compute.ts:

Free: slice eligible courses to top 5
Premium: return full list with fit scores
Phase 4 — Premium Features
4.1 Full match list with fit scores

Add a fitScore to each compute result (% of subject marks above required minimums). Free users get top 5 with scores hidden; premium gets the full sorted list.

4.2 Unlimited saved results & grade tracking

Free users: read-only view of their latest grade entry, no history.
Premium users: full grade history retained, unlimited saves via learnerGrade table.

4.3 Application deadline reminders

Varsities schema already has applicationStartDate / applicationEndDate. New tRPC query deadlineReminders (premium-gated): returns upcoming deadlines for universities matching the user's eligible courses. Dashboard card: "X days until [UCT] closes applications."

4.4 PDF report

New API route: src/app/api/export/report/route.ts

Uses @react-pdf/renderer to render a shareable PDF
Contents: APS score, grades table, eligible universities/courses, upcoming deadlines
Premium-gated at the API level (check session plan before generating)
Phase 5 — Subscription Lifecycle
5.1 Expiry cron

Daily cron (Vercel cron or GitHub Actions):

Query subscriptions where expiresAt < now and status = "active"
Set status = "expired", set user.plan = "free"
5.2 Renewal flow

Dashboard banner when expiresAt < now + 30 days: "Your premium expires in X days — renew for R79." Re-initiates the PayFast flow; ITN handler bumps expiresAt by 365 days.

Phase 6 — UI Changes
Location Free experience Premium prompt
Course results Top 5 + blurred list below "See all X matches — upgrade for R79/year"
Dashboard Basic APS card Lock icon on deadlines, grade history, PDF
PDF export button Disabled / greyed out Tooltip: "Premium feature"
Profile/settings Plan badge: "Free" Plan badge: "Premium" + expiry date
Single reusable <UpgradeModal> component triggered from any locked feature, listing the 4 premium benefits + PayFast CTA.

Implementation Order
Schema — subscription table + plan column + migrate
PayFast ITN webhook — revenue-critical path
premiumProcedure + compute gating — core enforcement
Upgrade modal + checkout flow — conversion
Grade history limits — data layer guard
Deadline reminders — low lift, high perceived value
PDF export — most complex, do last
