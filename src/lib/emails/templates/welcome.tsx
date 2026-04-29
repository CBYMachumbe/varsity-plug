import { Section, Text, Hr } from "@react-email/components";
import * as React from "react";
import { EmailLayout, brand } from "../components/layout";
import { EmailButton } from "../components/button";

interface WelcomeEmailProps {
  userName: string;
  dashboardUrl: string;
}

export function WelcomeEmail({ userName, dashboardUrl }: WelcomeEmailProps) {
  const firstName = userName.split(" ")[0];
  return (
    <EmailLayout preview={`Welcome to Varsity Plug, ${firstName}!`}>
      <Text
        style={{
          color: brand.text,
          fontSize: "22px",
          fontWeight: "700",
          margin: "0 0 8px",
          letterSpacing: "-0.3px",
        }}
      >
        Welcome to Varsity Plug 🎉
      </Text>

      <Text style={{ color: brand.muted, fontSize: "15px", margin: "0 0 20px" }}>
        Hi {firstName}, your account is all set. Here's what you can do right away:
      </Text>

      {/* Feature list */}
      {[
        ["🎯 Calculate your APS score", "Enter your matric subjects and marks to see your APS."],
        ["🏫 Explore universities", "Browse courses from top South African universities."],
        ["📌 Get personalised matches", "We'll surface courses that match your score and interests."],
      ].map(([title, desc]) => (
        <Section
          key={title}
          style={{
            backgroundColor: brand.surface,
            borderRadius: "8px",
            border: `1px solid ${brand.border}`,
            padding: "14px 16px",
            margin: "0 0 10px",
          }}
        >
          <Text
            style={{ color: brand.text, fontSize: "14px", fontWeight: "600", margin: "0 0 2px" }}
          >
            {title}
          </Text>
          <Text style={{ color: brand.muted, fontSize: "13px", margin: 0 }}>
            {desc}
          </Text>
        </Section>
      ))}

      <Section style={{ margin: "28px 0 24px" }}>
        <EmailButton href={dashboardUrl}>Go to dashboard</EmailButton>
      </Section>

      <Hr style={{ borderColor: brand.border, margin: "0 0 20px" }} />

      <Text style={{ color: brand.muted, fontSize: "13px", margin: 0, lineHeight: "1.6" }}>
        Need help? Visit our{" "}
        <span style={{ color: brand.primary }}>help centre</span> or reply to this
        email — we're happy to assist.
      </Text>
    </EmailLayout>
  );
}

export default WelcomeEmail;
