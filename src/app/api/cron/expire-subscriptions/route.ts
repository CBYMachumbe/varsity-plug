import { NextRequest, NextResponse } from "next/server";
import { and, eq, gte, inArray, lt } from "drizzle-orm";
import db from "@/server/db";
import { subscriptions, user } from "@/server/db/schema";
import { env } from "@/env";

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  if (env.CRON_SECRET && authHeader !== `Bearer ${env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const now = new Date();

  // Find all active subscriptions that have expired
  const expired = await db
    .select({ userId: subscriptions.userId })
    .from(subscriptions)
    .where(and(eq(subscriptions.status, "active"), lt(subscriptions.expiresAt, now)));

  if (expired.length === 0) {
    return NextResponse.json({ ok: true, expired: 0, downgraded: 0 });
  }

  // Mark them all as expired
  await db
    .update(subscriptions)
    .set({ status: "expired" })
    .where(and(eq(subscriptions.status, "active"), lt(subscriptions.expiresAt, now)));

  const expiredUserIds = [...new Set(expired.map((r) => r.userId))];

  // Check if any of those users still have a valid active subscription (e.g. renewed)
  const stillActive = await db
    .select({ userId: subscriptions.userId })
    .from(subscriptions)
    .where(
      and(
        inArray(subscriptions.userId, expiredUserIds),
        eq(subscriptions.status, "active"),
        gte(subscriptions.expiresAt, now),
      ),
    );

  const stillActiveIds = new Set(stillActive.map((r) => r.userId));
  const toDowngrade = expiredUserIds.filter((id) => !stillActiveIds.has(id));

  if (toDowngrade.length > 0) {
    await db
      .update(user)
      .set({ plan: "free" })
      .where(inArray(user.id, toDowngrade));
  }

  return NextResponse.json({
    ok: true,
    expired: expiredUserIds.length,
    downgraded: toDowngrade.length,
  });
}
