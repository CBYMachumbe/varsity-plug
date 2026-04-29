import {
  Body,
  Container,
  Font,
  Head,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import * as React from "react";

// Resolved brand tokens (from globals.css HSL vars → hex)
export const brand = {
  primary: "#7c3aed",       // hsl(262.1 83.3% 57.8%)
  primaryDark: "#6d28d9",   // hover/pressed shade
  bg: "#ffffff",
  surface: "#f8f8fb",       // card background
  border: "#e4e5ec",        // hsl(220 13% 91%)
  text: "#0c0f1e",          // hsl(224 71.4% 4.1%)
  muted: "#717585",         // hsl(220 8.9% 46.1%)
  amber: "#d97706",         // premium amber
  green: "#16a34a",
  red: "#dc2626",
} as const;

interface EmailLayoutProps {
  preview: string;
  children: React.ReactNode;
}

export function EmailLayout({ preview, children }: EmailLayoutProps) {
  return (
    <Html lang="en">
      <Head>
        <Font
          fontFamily="Inter"
          fallbackFontFamily="Arial"
          webFont={{
            url: "https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiJ-Ek-_EeA.woff2",
            format: "woff2",
          }}
          fontWeight={400}
          fontStyle="normal"
        />
        <Font
          fontFamily="Inter"
          fallbackFontFamily="Arial"
          webFont={{
            url: "https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuI6fAZ9hiJ-Ek-_EeA.woff2",
            format: "woff2",
          }}
          fontWeight={600}
          fontStyle="normal"
        />
      </Head>
      <Preview>{preview}</Preview>
      <Body
        style={{
          backgroundColor: brand.surface,
          fontFamily:
            "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif",
          margin: 0,
          padding: 0,
        }}
      >
        {/* Header */}
        <Section
          style={{
            backgroundColor: brand.primary,
            padding: "20px 0",
          }}
        >
          <Container style={{ maxWidth: "580px", margin: "0 auto", padding: "0 24px" }}>
            <Text
              style={{
                color: "#ffffff",
                fontSize: "20px",
                fontWeight: "700",
                margin: 0,
                letterSpacing: "-0.3px",
              }}
            >
              🎓 Varsity Plug
            </Text>
          </Container>
        </Section>

        {/* Card */}
        <Container
          style={{
            maxWidth: "580px",
            margin: "32px auto",
            padding: "0 16px",
          }}
        >
          <Section
            style={{
              backgroundColor: brand.bg,
              borderRadius: "12px",
              border: `1px solid ${brand.border}`,
              padding: "40px 40px 32px",
            }}
          >
            {children}
          </Section>

          {/* Footer */}
          <Hr style={{ borderColor: brand.border, margin: "24px 0 16px" }} />
          <Text
            style={{
              color: brand.muted,
              fontSize: "12px",
              lineHeight: "1.6",
              textAlign: "center",
              margin: 0,
            }}
          >
            © {new Date().getFullYear()} Varsity Plug. All rights reserved.
            <br />
            <Link
              href="https://varsityplug.co.za/privacy-policy"
              style={{ color: brand.muted }}
            >
              Privacy Policy
            </Link>
            {" · "}
            <Link
              href="https://varsityplug.co.za/terms-of-service"
              style={{ color: brand.muted }}
            >
              Terms of Service
            </Link>
          </Text>
        </Container>
      </Body>
    </Html>
  );
}
