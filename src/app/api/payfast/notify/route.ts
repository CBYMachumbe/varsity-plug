import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { eq } from "drizzle-orm";
import db from "@/server/db";
import { subscriptions, user } from "@/server/db/schema";
import { env } from "@/env";

function buildSignature(params: Record<string, string>, passphrase: string) {
  const queryString = Object.entries(params)
    .filter(([k]) => k !== "signature")
    .map(([k, v]) => `${k}=${encodeURIComponent(v.trim()).replace(/%20/g, "+")}`)
    .join("&");
  const withPassphrase = passphrase
    ? `${queryString}&passphrase=${encodeURIComponent(passphrase.trim()).replace(/%20/g, "+")}`
    : queryString;
  return crypto.createHash("md5").update(withPassphrase).digest("hex");
}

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
  const expectedSignature = buildSignature(params, passphrase);
  if (params.signature !== expectedSignature) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  // 2. Verify payment amount
  if (params.amount_gross !== "79.00") {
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
  const expiresAt = new Date(now);
  expiresAt.setFullYear(expiresAt.getFullYear() + 1);

  // 5. Upsert subscription and upgrade user plan in parallel
  await Promise.all([
    db
      .insert(subscriptions)
      .values({
        userId,
        paymentProvider: "payfast",
        status: "active",
        paymentReference: params.pf_payment_id ?? null,
        amount: 7900,
        startDate: now,
        expiresAt,
        createdAt: now,
      })
      .onDuplicateKeyUpdate({
        set: {
          status: "active",
          paymentReference: params.pf_payment_id ?? null,
          startDate: now,
          expiresAt,
        },
      }),
    db.update(user).set({ plan: "premium" }).where(eq(user.id, userId)),
  ]);

  return NextResponse.json({ ok: true });
}
