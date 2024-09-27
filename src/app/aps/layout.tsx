import "@/styles/globals.css";

import { GeistSans } from "geist/font/sans";
import { type Metadata } from "next";

import { TRPCReactProvider } from "@/trpc/react";

export const metadata: Metadata = {
  title: "varsity plug",
  description:
    "Calculate your APS score and unlock personalized course and university recommendations tailored to your academic strengths.",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${GeistSans.variable}`}>
      <body>
        <TRPCReactProvider>
          <main>
            <section className="flex h-screen w-full items-center justify-center bg-slate-400 text-6xl">
              {children}
            </section>
          </main>
        </TRPCReactProvider>
      </body>
    </html>
  );
}
