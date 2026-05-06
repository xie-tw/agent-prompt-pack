"use client";

import { useState } from "react";

const includes = [
  "100+ handcrafted system prompts",
  "6 categories covering all major use cases",
  "Works with ChatGPT, Claude, Gemini & more",
  "Clean Markdown format, easy to customize",
  "Instant ZIP download after purchase",
  "Lifetime access — no subscription",
  "New prompts added free for 12 months",
];

export default function Pricing() {
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(data.error || "Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="pricing" className="py-24 px-6 border-t border-zinc-800/50">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Simple, honest pricing.
          </h2>
          <p className="text-zinc-400 text-lg">
            No subscription. No upsells. Just 100+ great prompts.
          </p>
        </div>

        {/* Pricing card */}
        <div className="relative rounded-3xl border border-violet-500/30 bg-gradient-to-b from-violet-500/10 to-transparent p-8 sm:p-10 glow-purple">
          {/* Badge */}
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
            <span className="px-4 py-1 bg-violet-500 text-white text-sm font-semibold rounded-full">
              One-time purchase
            </span>
          </div>

          <div className="flex items-end gap-2 mb-8 mt-2">
            <span className="text-6xl font-bold text-white">$15</span>
            <span className="text-zinc-500 mb-2 text-lg">one-time</span>
          </div>

          <ul className="space-y-3 mb-10">
            {includes.map((item) => (
              <li key={item} className="flex items-start gap-3 text-zinc-300">
                <svg
                  className="w-5 h-5 text-violet-400 flex-shrink-0 mt-0.5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <button
            onClick={handleCheckout}
            disabled={loading}
            className="w-full py-4 px-6 bg-white text-black font-bold text-lg rounded-xl hover:bg-zinc-100 transition-all duration-200 shadow-lg shadow-white/10 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3"
          >
            {loading ? (
              <>
                <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Redirecting to checkout...
              </>
            ) : (
              <>
                Get Instant Access — $15
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </>
            )}
          </button>

          <p className="text-center text-sm text-zinc-600 mt-4">
            🔒 Secure checkout via Stripe
          </p>
        </div>

        {/* Social proof */}
        <div className="mt-10 text-center text-sm text-zinc-600">
          Trusted by developers, writers & founders building with AI
        </div>
      </div>
    </section>
  );
}
