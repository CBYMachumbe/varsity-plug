import { Section, Text, Hr } from "@react-email/components";
import * as React from "react";
import { EmailLayout, brand } from "../components/layout";
import { EmailButton } from "../components/button";

interface PasswordResetEmailProps {
  resetUrl: string;
  userName?: string;
}

export function PasswordResetEmail({ resetUrl, userName }: PasswordResetEmailProps) {
  return (
    <EmailLayout preview="Reset your Varsity Plug password">
      <Text
        style={{
          color: brand.text,
          fontSize: "22px",
          fontWeight: "700",
          margin: "0 0 8px",
          letterSpacing: "-0.3px",
        }}
      >
        Reset your password
      </Text>

      <Text style={{ color: brand.muted, fontSize: "15px", margin: "0 0 24px" }}>
        Hi{userName ? ` ${userName}` : ""}, we received a request to reset the
        password for your Varsity Plug account.
      </Text>

      <Section style={{ margin: "0 0 28px" }}>
        <EmailButton href={resetUrl}>Reset password</EmailButton>
      </Section>

      <Section
        style={{
          backgroundColor: brand.surface,
          borderRadius: "8px",
          border: `1px solid ${brand.border}`,
          padding: "14px 16px",
          margin: "0 0 24px",
        }}
      >
        <Text
          style={{ color: brand.muted, fontSize: "13px", margin: 0, lineHeight: "1.6" }}
        >
          This link expires in <strong style={{ color: brand.text }}>1 hour</strong>.
          If you didn't request a password reset, you can safely ignore this email — your
          password won't change.
        </Text>
      </Section>

      <Hr style={{ borderColor: brand.border, margin: "0 0 20px" }} />

      <Text style={{ color: brand.muted, fontSize: "12px", margin: 0 }}>
        If the button above doesn't work, paste this URL into your browser:
        <br />
        <span style={{ color: brand.primary, wordBreak: "break-all" }}>{resetUrl}</span>
      </Text>
    </EmailLayout>
  );
}

export default PasswordResetEmail;
