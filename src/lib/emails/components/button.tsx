import { Button } from "@react-email/components";
import * as React from "react";
import { brand } from "./layout";

interface EmailButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "amber";
}

export function EmailButton({ href, children, variant = "primary" }: EmailButtonProps) {
  const bg = variant === "amber" ? brand.amber : brand.primary;
  return (
    <Button
      href={href}
      style={{
        backgroundColor: bg,
        borderRadius: "8px",
        color: "#ffffff",
        display: "inline-block",
        fontSize: "15px",
        fontWeight: "600",
        padding: "12px 28px",
        textDecoration: "none",
        textAlign: "center",
      }}
    >
      {children}
    </Button>
  );
}
