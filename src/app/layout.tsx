import "@/styles/globals.css";

import { GeistSans } from "geist/font/sans";
import { type Metadata } from "next";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Toaster } from "@/components/ui/sonner";

import { Providers } from "@/components/providers";

export const metadata: Metadata = {
  title: "varsity plug",
  description:
    "Calculate your APS score and unlock personalized course and university recommendations tailored to your academic strengths.",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

export default function RootLayout({
  children,
  modal,
}: Readonly<{ children: React.ReactNode; modal: React.ReactNode }>) {
  return (
    <html lang="en" className={`${GeistSans.variable}`}>
      <body>
        <Providers>
          <div className="flex h-screen flex-col">
            <Navbar />
            {modal}
            {children}
            <Toaster position="top-center" />
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
