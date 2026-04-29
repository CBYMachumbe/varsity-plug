import nodemailer from "nodemailer";
import { render } from "@react-email/components";
import { env } from "@/env";
import { PasswordResetEmail } from "./templates/password-reset";
import { WelcomeEmail } from "./templates/welcome";
import { PaymentConfirmationEmail } from "./templates/payment-confirmation";
import { SubscriptionExpiryEmail } from "./templates/subscription-expiry";
import { ApplicationDeadlineEmail } from "./templates/application-deadline";
import type React from "react";

// ─── Transport ──────────────────────────────────────────────────────────────

function createTransport() {
  return nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT ?? 587,
    secure: (env.SMTP_PORT ?? 587) === 465,
    auth: env.SMTP_USER
      ? { user: env.SMTP_USER, pass: env.SMTP_PASS }
      : undefined,
  });
}

const FROM = env.SMTP_FROM ?? "noreply@varsityplug.co.za";

async function send(
  to: string,
  subject: string,
  component: React.ReactElement,
) {
  const [html, text] = await Promise.all([
    render(component),
    render(component, { plainText: true }),
  ]);
  await createTransport().sendMail({ from: FROM, to, subject, html, text });
}

// ─── Public send functions ───────────────────────────────────────────────────

export async function sendPasswordResetEmail(to: string, resetUrl: string, userName?: string) {
  await send(
    to,
    "Reset your Varsity Plug password",
    PasswordResetEmail({ resetUrl, userName }) as React.ReactElement,
  );
}

export async function sendWelcomeEmail(to: string, userName: string, baseUrl: string) {
  await send(
    to,
    `Welcome to Varsity Plug, ${userName.split(" ")[0]}!`,
    WelcomeEmail({ userName, dashboardUrl: `${baseUrl}/dashboard` }) as React.ReactElement,
  );
}

export async function sendPaymentConfirmationEmail(
  to: string,
  opts: {
    userName: string;
    amountZar: number;
    paymentReference: string;
    expiresAt: Date;
    baseUrl: string;
  },
) {
  await send(
    to,
    "Your Varsity Plug Premium subscription is confirmed",
    PaymentConfirmationEmail({
      ...opts,
      dashboardUrl: `${opts.baseUrl}/dashboard`,
    }) as React.ReactElement,
  );
}

export async function sendSubscriptionExpiryEmail(
  to: string,
  opts: {
    userName: string;
    daysUntilExpiry: number;
    expiresAt: Date;
    baseUrl: string;
  },
) {
  await send(
    to,
    `Your Premium plan expires in ${opts.daysUntilExpiry} day${opts.daysUntilExpiry === 1 ? "" : "s"}`,
    SubscriptionExpiryEmail({
      ...opts,
      renewUrl: `${opts.baseUrl}/billing`,
    }) as React.ReactElement,
  );
}

export async function sendApplicationDeadlineEmail(
  to: string,
  opts: {
    userName: string;
    deadlines: Array<{
      universityName: string;
      courseName: string;
      deadline: Date;
      applicationUrl?: string;
    }>;
    baseUrl: string;
  },
) {
  await send(
    to,
    `Reminder: ${opts.deadlines.length} application deadline${opts.deadlines.length === 1 ? "" : "s"} coming up`,
    ApplicationDeadlineEmail({
      ...opts,
      dashboardUrl: `${opts.baseUrl}/dashboard`,
    }) as React.ReactElement,
  );
}
