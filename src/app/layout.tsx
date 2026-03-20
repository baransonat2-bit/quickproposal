import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "QuickProposal — AI-Powered Proposals in Seconds",
  description:
    "Generate professional client proposals instantly with AI. Fill in your project details and get a polished, persuasive proposal ready to send.",
  openGraph: {
    title: "QuickProposal",
    description: "AI-powered proposals in seconds.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
