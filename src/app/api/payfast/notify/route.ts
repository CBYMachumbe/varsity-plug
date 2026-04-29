import { NextRequest, NextResponse } from "next/server";
import { and, desc, eq, gte } from "drizzle-orm";
import db from "@/server/db";
import { subscriptions, user } from "@/server/db/schema";
import { env } from "@/env";
import { buildSignature } from "@/lib/payfast/signature";
import { logEvent } from "@/lib/analytics/log-event";
import { sendPaymentConfirmationEmail } from "@/lib/email";

async function verifyWithPayFast(body: string, isSandbox: boolean) {
  const host = isSandbox
    ? "sandbox.payfast.co.za"
    : "www.payfast.co.za";
  const res = await fetch(`https://${host}/eng/query/validate`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  const text = await res.text();
  return text === "VALID";
}

export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const params = Object.fromEntries(new URLSearchParams(rawBody));

  const passphrase = env.PAYFAST_PASSPHRASE ?? "";
  const isSandbox = env.PAYFAST_SANDBOX === "true";

  // 1. Verify signature
  const expectedSignature = buildSignature(params, passphrase, { excludeKey: "signature" });
  if (params.signature !== expectedSignature) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  // 2. Verify payment amount
  if (params.amount_gross !== env.NEXT_PUBLIC_PREMIUM_PRICE_ZAR.toFixed(2)) {
    return NextResponse.json({ error: "Amount mismatch" }, { status: 400 });
  }

  // 3. Verify with PayFast server
  const isValid = await verifyWithPayFast(rawBody, isSandbox);
  if (!isValid) {
    return NextResponse.json({ error: "PayFast validation failed" }, { status: 400 });
  }

  // 4. Only process completed payments
  if (params.payment_status !== "COMPLETE") {
    return NextResponse.json({ ok: true });
  }

  const userId = params.custom_str1;
  if (!userId) {
    return NextResponse.json({ error: "Missing user id" }, { status: 400 });
  }

  const now = new Date();

  // 5. Check for an existing active subscription to extend from (renewal support)
  const existing = await db.query.subscriptions.findFirst({
    where: and(
      eq(subscriptions.userId, userId),
      eq(subscriptions.status, "active"),
      gte(subscriptions.expiresAt, now),
    ),
    orderBy: desc(subscriptions.expiresAt),
  });

  const baseDate = existing?.expiresAt ?? now;
  const expiresAt = new Date(baseDate);
  expiresAt.setFullYear(expiresAt.getFullYear() + 1);

  // 6. Insert new subscription row and upgrade user plan in parallel
  const dbUser = await db.query.user.findFirst({ where: eq(user.id, userId) });

  await Promise.all([
    db.insert(subscriptions).values({
      userId,
      paymentProvider: "payfast",
      status: "active",
      paymentReference: params.pf_payment_id ?? null,
      amount: env.NEXT_PUBLIC_PREMIUM_PRICE_ZAR * 100,
      startDate: now,
      expiresAt,
      createdAt: now,
    }),
    db.update(user).set({ plan: "premium" }).where(eq(user.id, userId)),
    logEvent({
      userId,
      eventType: "subscription_created",
      metadata: { paymentReference: params.pf_payment_id ?? null, amount: env.NEXT_PUBLIC_PREMIUM_PRICE_ZAR * 100 },
      // no ip — this request comes from PayFast's servers, not the user's browser
    }),
  ]);

  // Send confirmation email (fire-and-forget — don't block the PayFast response)
  if (dbUser?.email) {
    const baseUrl = env.NEXTAUTH_URL ?? "http://localhost:3000";
    sendPaymentConfirmationEmail(dbUser.email, {
      userName: dbUser.name ?? "there",
      amountZar: env.NEXT_PUBLIC_PREMIUM_PRICE_ZAR,
      paymentReference: params.pf_payment_id ?? "—",
      expiresAt,
      baseUrl,
    }).catch(() => { /* non-critical — don't fail the webhook */ });
  }

  return NextResponse.json({ ok: true });
}
