import { NextResponse } from "next/server";
import crypto from "crypto";
import { getServerAuthSession } from "@/server/auth";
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

export async function POST() {
  const session = await getServerAuthSession();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const merchantId = env.PAYFAST_MERCHANT_ID;
  const merchantKey = env.PAYFAST_MERCHANT_KEY;
  const passphrase = env.PAYFAST_PASSPHRASE ?? "";

  if (!merchantId || !merchantKey) {
    return NextResponse.json(
      { error: "PayFast not configured" },
      { status: 500 },
    );
  }

  const baseUrl = env.NEXTAUTH_URL ?? "http://localhost:3000";
  const isSandbox = env.PAYFAST_SANDBOX === "true";

  const params: Record<string, string> = {
    merchant_id: merchantId,
    merchant_key: merchantKey,
    return_url: `${baseUrl}/dashboard?payment=success`,
    cancel_url: `${baseUrl}/dashboard?payment=cancelled`,
    notify_url: `${baseUrl}/api/payfast/notify`,
    name_first: session.user.name?.split(" ")[0] ?? "",
    name_last: session.user.name?.split(" ").slice(1).join(" ") ?? "",
    email_address: session.user.email ?? "",
    m_payment_id: session.user.id,
    amount: "79.00",
    item_name: "Varsity Plug Premium (Annual)",
    custom_str1: session.user.id,
  };

  const signature = buildSignature(params, passphrase);
  const payload = { ...params, signature };

  const payfastUrl = isSandbox ? PAYFAST_SANDBOX_URL : PAYFAST_LIVE_URL;

  return NextResponse.json({ url: payfastUrl, payload });
}
