import { Section, Text, Hr } from "@react-email/components";
import * as React from "react";
import { EmailLayout, brand } from "../components/layout";
import { EmailButton } from "../components/button";

interface SubscriptionExpiryEmailProps {
  userName: string;
  daysUntilExpiry: number;
  expiresAt: Date;
  renewUrl: string;
}

export function SubscriptionExpiryEmail({
  userName,
  daysUntilExpiry,
  expiresAt,
  renewUrl,
}: SubscriptionExpiryEmailProps) {
  const firstName = userName.split(" ")[0];
  const isUrgent = daysUntilExpiry <= 3;
  const formattedExpiry = expiresAt.toLocaleDateString("en-ZA", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <EmailLayout
      preview={`Your Premium plan expires in ${daysUntilExpiry} day${daysUntilExpiry === 1 ? "" : "s"}`}
    >
      {/* Urgency banner */}
      <Section
        style={{
          backgroundColor: isUrgent ? "#fef2f2" : "#fffbeb",
          border: `1px solid ${isUrgent ? "#fecaca" : "#fde68a"}`,
          borderRadius: "8px",
          padding: "12px 16px",
          margin: "0 0 24px",
        }}
      >
        <Text
          style={{
            color: isUrgent ? brand.red : brand.amber,
            fontSize: "14px",
            fontWeight: "600",
            margin: 0,
          }}
        >
          {isUrgent ? "⚠️" : "⏳"}{" "}
          {daysUntilExpiry === 1
            ? "Your Premium plan expires tomorrow"
            : `Your Premium plan expires in ${daysUntilExpiry} days`}
        </Text>
      </Section>

      <Text
        style={{
          color: brand.text,
          fontSize: "22px",
          fontWeight: "700",
          margin: "0 0 8px",
          letterSpacing: "-0.3px",
        }}
      >
        Time to renew your plan
      </Text>

      <Text style={{ color: brand.muted, fontSize: "15px", margin: "0 0 20px" }}>
        Hi {firstName}, your Varsity Plug Premium subscription expires on{" "}
        <strong style={{ color: brand.text }}>{formattedExpiry}</strong>. Renew
        now to keep uninterrupted access.
      </Text>

      {/* What you'll lose */}
      <Section
        style={{
          backgroundColor: brand.surface,
          borderRadius: "8px",
          border: `1px solid ${brand.border}`,
          padding: "16px",
          margin: "0 0 28px",
        }}
      >
        <Text
          style={{
            color: brand.muted,
            fontSize: "11px",
            fontWeight: "600",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            margin: "0 0 12px",
          }}
        >
          After expiry you'll lose access to
        </Text>
        {[
          "Unlimited course matches",
          "Application deadline reminders",
          "Priority support",
        ].map((item) => (
          <Text
            key={item}
            style={{ color: brand.muted, fontSize: "13px", margin: "0 0 4px" }}
          >
            ✕ {item}
          </Text>
        ))}
      </Section>

      <Section style={{ margin: "0 0 24px" }}>
        <EmailButton href={renewUrl} variant="amber">
          Renew Premium — R79/year
        </EmailButton>
      </Section>

      <Hr style={{ borderColor: brand.border, margin: "0 0 20px" }} />

      <Text style={{ color: brand.muted, fontSize: "12px", margin: 0, lineHeight: "1.6" }}>
        If you have questions about your subscription, reply to this email and
        we'll help you out.
      </Text>
    </EmailLayout>
  );
}

export default SubscriptionExpiryEmail;
