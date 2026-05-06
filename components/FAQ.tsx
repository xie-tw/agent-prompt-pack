"use client";

import { useState } from "react";

const faqs = [
  {
    q: "What exactly do I get after purchasing?",
    a: "You get a ZIP file containing 100+ AI agent system prompts organized into 6 categories: Coding Assistant, Writing & Content, Data Analysis, Customer Support, Research & Summary, and Productivity. Each prompt is a production-ready Markdown file you can drop directly into any AI tool.",
  },
  {
    q: "Which AI tools do these prompts work with?",
    a: "All of them. The prompts are plain text in Markdown format, compatible with ChatGPT, Claude, Gemini, Mistral, and any other LLM that accepts system prompts. No lock-in.",
  },
  {
    q: "Is this a subscription? Will I be charged again?",
    a: "No subscription, ever. This is a one-time purchase of $15. You get lifetime access to everything included today plus updates for the next 12 months — no recurring charges.",
  },
  {
    q: "How do I receive the download link?",
    a: "Immediately after your payment is confirmed, you'll be redirected to a success page with a direct download button. No email required. No account to create. Just pay and download.",
  },
  {
    q: "Can I use these prompts commercially?",
    a: "Yes. Once purchased, you can use these prompts in your own products, client projects, or internal tools. You may not resell the raw prompts as a standalone product.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-24 px-6 border-t border-zinc-800/50">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Frequently asked questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="glass-card rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-white/[0.02] transition-colors"
              >
                <span className="font-medium text-white pr-4">{faq.q}</span>
                <svg
                  className={`w-5 h-5 text-zinc-400 flex-shrink-0 transition-transform duration-200 ${
                    open === i ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {open === i && (
                <div className="px-6 pb-6">
                  <p className="text-zinc-400 leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
