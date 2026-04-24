import { TRPCError } from "@trpc/server";
import { desc, eq, and } from "drizzle-orm";
import { createTRPCRouter, protectedProcedure } from "@/server/api/trpc";
import { env } from "@/env";
import db from "@/server/db";
import { subscriptions } from "@/server/db/schema";
import { buildSignature } from "@/lib/payfast/signature";
import { extractIp, logEvent } from "@/lib/analytics/log-event";

const PAYFAST_SANDBOX_URL = "https://sandbox.payfast.co.za/eng/process";
const PAYFAST_LIVE_URL = "https://www.payfast.co.za/eng/process";

export const subscriptionRouter = createTRPCRouter({
  status: protectedProcedure.query(async ({ ctx }) => {
    const userId = ctx.session.user.id;
    const isPremium = ctx.session.user.plan === "premium";

    if (!isPremium)
      return { isPremium: false, expiresAt: null, daysUntilExpiry: null };

    const sub = await db.query.subscriptions.findFirst({
      where: and(
        eq(subscriptions.userId, userId),
        eq(subscriptions.status, "active"),
      ),
      orderBy: desc(subscriptions.expiresAt),
    });

    if (!sub)
      return { isPremium: true, expiresAt: null, daysUntilExpiry: null };

    const daysUntilExpiry = Math.ceil(
      (sub.expiresAt.getTime() - Date.now()) / (1000 * 60 * 60 * 24),
    );

    return { isPremium: true, expiresAt: sub.expiresAt, daysUntilExpiry };
  }),

  history: protectedProcedure.query(async ({ ctx }) => {
    const userId = ctx.session.user.id;
    return db.query.subscriptions.findMany({
      where: eq(subscriptions.userId, userId),
      orderBy: desc(subscriptions.createdAt),
    });
  }),

  initiate: protectedProcedure.mutation(async ({ ctx }) => {
    const merchantId = env.PAYFAST_MERCHANT_ID;
    const merchantKey = env.PAYFAST_MERCHANT_KEY;
    const passphrase = env.PAYFAST_PASSPHRASE ?? "";

    if (!merchantId || !merchantKey) {
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "PayFast is not configured",
      });
    }

    const { user } = ctx.session;
    const baseUrl = env.NEXTAUTH_URL ?? "http://localhost:3000";
    const isSandbox = env.PAYFAST_SANDBOX === "true";

    const rawParams: Record<string, string> = {
      merchant_id: merchantId,
      merchant_key: merchantKey,
      return_url: `${baseUrl}/dashboard?payment=success`,
      cancel_url: `${baseUrl}/dashboard?payment=cancelled`,
      notify_url: `${baseUrl}/api/payfast/notify`,
      name_first: user.name?.split(" ")[0] ?? "",
      name_last: user.name?.split(" ").slice(1).join(" ") ?? "",
      email_address: user.email ?? "",
      m_payment_id: user.id,
      amount: env.NEXT_PUBLIC_PREMIUM_PRICE_ZAR.toFixed(2),
      item_name: "Varsity Plug Premium (Annual)",
      custom_str1: user.id,
    };

    // Drop empty strings so what we sign exactly matches what we send
    const params = Object.fromEntries(
      Object.entries(rawParams).filter(([, v]) => v !== ""),
    ) as Record<string, string>;

    const signature = buildSignature(params, passphrase);

    await logEvent({
      userId: user.id,
      eventType: "upgrade_initiated",
      ip: extractIp(ctx.headers),
    });

    return {
      url: isSandbox ? PAYFAST_SANDBOX_URL : PAYFAST_LIVE_URL,
      payload: { ...params, signature },
    };
  }),
});
