import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MaintenAIQ — Industrial GenAI Telemetry & Machine Intelligence",
  description: "High-speed AI-powered predictive maintenance, anomaly detection, machine health risk scoring, and Gemini GenAI root cause analysis.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased font-sans">
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100">{children}</body>
    </html>
  );
}
