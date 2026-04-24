import crypto from "crypto";
import { TRPCError } from "@trpc/server";
import { createTRPCRouter, protectedProcedure } from "@/server/api/trpc";
import { env } from "@/env";

const PAYFAST_SANDBOX_URL = "https://sandbox.payfast.co.za/eng/process";
const PAYFAST_LIVE_URL = "https://www.payfast.co.za/eng/process";

function buildSignature(params: Record<string, string>, passphrase: string) {
  const queryString = Object.entries(params)
    .map(([k, v]) => `${k}=${encodeURIComponent(v.trim()).replace(/%20/g, "+")}`)
    .join("&");
  const withPassphrase = passphrase
    ? `${queryString}&passphrase=${encodeURIComponent(passphrase.trim()).replace(/%20/g, "+")}`
    : queryString;
  return crypto.createHash("md5").update(withPassphrase).digest("hex");
}

export const subscriptionRouter = createTRPCRouter({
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

    const params: Record<string, string> = {
      merchant_id: merchantId,
      merchant_key: merchantKey,
      return_url: `${baseUrl}/dashboard?payment=success`,
      cancel_url: `${baseUrl}/dashboard?payment=cancelled`,
      notify_url: `${baseUrl}/api/payfast/notify`,
      name_first: user.name?.split(" ")[0] ?? "",
      name_last: user.name?.split(" ").slice(1).join(" ") ?? "",
      email_address: user.email ?? "",
      m_payment_id: user.id,
      amount: "79.00",
      item_name: "Varsity Plug Premium (Annual)",
      custom_str1: user.id,
    };

    const signature = buildSignature(params, passphrase);

    return {
      url: isSandbox ? PAYFAST_SANDBOX_URL : PAYFAST_LIVE_URL,
      payload: { ...params, signature },
    };
  }),
});
