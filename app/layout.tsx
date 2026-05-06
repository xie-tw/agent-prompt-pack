import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Agent Prompt Pack — 100+ AI Agent System Prompts",
  description:
    "Stop wasting hours writing prompts. Get 100+ battle-tested AI Agent System Prompts for every use case. One-time purchase of $15, lifetime access.",
  keywords: [
    "AI prompts",
    "agent prompts",
    "system prompts",
    "ChatGPT prompts",
    "Claude prompts",
    "AI agent",
    "prompt engineering",
  ],
  openGraph: {
    title: "Agent Prompt Pack — 100+ AI Agent System Prompts",
    description:
      "Stop wasting hours writing prompts. Get 100+ battle-tested AI Agent System Prompts for every use case.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Agent Prompt Pack — 100+ AI Agent System Prompts",
    description:
      "Stop wasting hours writing prompts. Get 100+ battle-tested AI Agent System Prompts for every use case.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-[#0a0a0a] text-white antialiased">
        {children}
      </body>
    </html>
  );
}
