import type { Metadata } from "next";
import ScrollReveal from "@/components/scroll-reveal";
import "./globals.css";

export const metadata: Metadata = {
  title: "EduYatra \u2014 Localized AI Exam Prep for IELTS, PTE & Digital SAT",
  description:
    "EduYatra delivers automated high-fidelity language feedback, real-time exam metrics, and cross-border placement logic engineered for Nepal's urban and rural learners.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Poppins:wght@500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-neutral-white font-sans text-neutral-slate antialiased">
        {children}
        <ScrollReveal />
      </body>
    </html>
  );
}
