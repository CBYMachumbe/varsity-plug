import { Section, Text, Hr } from "@react-email/components";
import * as React from "react";
import { EmailLayout, brand } from "../components/layout";
import { EmailButton } from "../components/button";

interface DeadlineItem {
  universityName: string;
  courseName: string;
  deadline: Date;
  applicationUrl?: string;
}

interface ApplicationDeadlineEmailProps {
  userName: string;
  deadlines: DeadlineItem[];
  dashboardUrl: string;
}

export function ApplicationDeadlineEmail({
  userName,
  deadlines,
  dashboardUrl,
}: ApplicationDeadlineEmailProps) {
  const firstName = userName.split(" ")[0];
  const today = new Date();

  const daysUntil = (d: Date) =>
    Math.ceil((d.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  const urgencyColor = (days: number) => {
    if (days <= 7) return brand.red;
    if (days <= 14) return brand.amber;
    return brand.green;
  };

  const urgencyLabel = (days: number) => {
    if (days === 0) return "Today!";
    if (days === 1) return "Tomorrow";
    return `${days} days left`;
  };

  return (
    <EmailLayout
      preview={`Application deadline reminder — ${deadlines.length} deadline${deadlines.length === 1 ? "" : "s"} coming up`}
    >
      <Text
        style={{
          color: brand.text,
          fontSize: "22px",
          fontWeight: "700",
          margin: "0 0 8px",
          letterSpacing: "-0.3px",
        }}
      >
        Upcoming application deadlines 📅
      </Text>

      <Text style={{ color: brand.muted, fontSize: "15px", margin: "0 0 24px" }}>
        Hi {firstName}, here are your upcoming university application deadlines.
        Don't miss your chance to apply!
      </Text>

      {deadlines.map((item, i) => {
        const days = daysUntil(item.deadline);
        const color = urgencyColor(days);
        const formattedDeadline = item.deadline.toLocaleDateString("en-ZA", {
          weekday: "short",
          day: "numeric",
          month: "long",
          year: "numeric",
        });

        return (
          <Section
            key={i}
            style={{
              backgroundColor: brand.bg,
              borderRadius: "10px",
              border: `1px solid ${brand.border}`,
              borderLeft: `4px solid ${color}`,
              padding: "16px 18px",
              margin: "0 0 12px",
            }}
          >
            <Text
              style={{
                color: brand.text,
                fontSize: "14px",
                fontWeight: "700",
                margin: "0 0 2px",
              }}
            >
              {item.universityName}
            </Text>
            <Text style={{ color: brand.muted, fontSize: "13px", margin: "0 0 8px" }}>
              {item.courseName}
            </Text>
            <Text style={{ color: brand.muted, fontSize: "12px", margin: "0 0 8px" }}>
              📅 {formattedDeadline}
            </Text>
            <Text
              style={{
                color,
                fontSize: "12px",
                fontWeight: "700",
                margin: 0,
              }}
            >
              {urgencyLabel(days)}
            </Text>
          </Section>
        );
      })}

      <Section style={{ margin: "28px 0 24px" }}>
        <EmailButton href={dashboardUrl}>View on dashboard</EmailButton>
      </Section>

      <Hr style={{ borderColor: brand.border, margin: "0 0 20px" }} />

      <Text style={{ color: brand.muted, fontSize: "12px", margin: 0, lineHeight: "1.6" }}>
        You're receiving this because you saved courses on Varsity Plug. You can
        manage your reminders from your dashboard preferences.
      </Text>
    </EmailLayout>
  );
}

export default ApplicationDeadlineEmail;
