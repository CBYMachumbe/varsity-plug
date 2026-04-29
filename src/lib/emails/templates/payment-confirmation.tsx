import { Section, Text, Hr, Row, Column } from "@react-email/components";
import * as React from "react";
import { EmailLayout, brand } from "../components/layout";
import { EmailButton } from "../components/button";

interface PaymentConfirmationEmailProps {
  userName: string;
  amountZar: number;
  paymentReference: string;
  expiresAt: Date;
  dashboardUrl: string;
}

export function PaymentConfirmationEmail({
  userName,
  amountZar,
  paymentReference,
  expiresAt,
  dashboardUrl,
}: PaymentConfirmationEmailProps) {
  const firstName = userName.split(" ")[0];
  const formattedExpiry = expiresAt.toLocaleDateString("en-ZA", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <EmailLayout preview={`Payment confirmed — you're on Varsity Plug Premium`}>
      {/* Success badge */}
      <Section
        style={{
          backgroundColor: "#f0fdf4",
          border: `1px solid #bbf7d0`,
          borderRadius: "8px",
          padding: "12px 16px",
          margin: "0 0 24px",
        }}
      >
        <Text
          style={{
            color: brand.green,
            fontSize: "14px",
            fontWeight: "600",
            margin: 0,
          }}
        >
          ✓ Payment successful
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
        You're now on Premium ✨
      </Text>

      <Text style={{ color: brand.muted, fontSize: "15px", margin: "0 0 24px" }}>
        Hi {firstName}, thank you for subscribing to Varsity Plug Premium. Your full
        access is active now.
      </Text>

      {/* Receipt table */}
      <Section
        style={{
          backgroundColor: brand.surface,
          borderRadius: "10px",
          border: `1px solid ${brand.border}`,
          padding: "20px",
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
            margin: "0 0 14px",
          }}
        >
          Receipt summary
        </Text>

        {[
          ["Plan", "Varsity Plug Premium (Annual)"],
          ["Amount", `R ${amountZar.toFixed(2)}`],
          ["Valid until", formattedExpiry],
          ["Reference", paymentReference],
        ].map(([label, value]) => (
          <Row key={label} style={{ marginBottom: "10px" }}>
            <Column style={{ width: "40%" }}>
              <Text
                style={{ color: brand.muted, fontSize: "13px", margin: 0 }}
              >
                {label}
              </Text>
            </Column>
            <Column>
              <Text
                style={{
                  color: brand.text,
                  fontSize: "13px",
                  fontWeight: "600",
                  margin: 0,
                  textAlign: "right",
                }}
              >
                {value}
              </Text>
            </Column>
          </Row>
        ))}
      </Section>

      {/* Premium perks */}
      <Text
        style={{
          color: brand.text,
          fontSize: "14px",
          fontWeight: "600",
          margin: "0 0 12px",
        }}
      >
        What's included in your Premium plan
      </Text>

      {[
        "Unlimited course matches across all universities",
        "Application deadline reminders",
        "Priority support",
      ].map((perk) => (
        <Text
          key={perk}
          style={{ color: brand.muted, fontSize: "13px", margin: "0 0 6px" }}
        >
          ✓ {perk}
        </Text>
      ))}

      <Section style={{ margin: "28px 0 24px" }}>
        <EmailButton href={dashboardUrl} variant="amber">
          Explore your Premium features
        </EmailButton>
      </Section>

      <Hr style={{ borderColor: brand.border, margin: "0 0 20px" }} />

      <Text style={{ color: brand.muted, fontSize: "12px", margin: 0, lineHeight: "1.6" }}>
        Questions about your subscription? Reply to this email and we'll sort it out.
      </Text>
    </EmailLayout>
  );
}

export default PaymentConfirmationEmail;
