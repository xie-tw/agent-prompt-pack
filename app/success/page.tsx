"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

type Status = "loading" | "success" | "error";

function SuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  const [status, setStatus] = useState<Status>("loading");
  const [downloadUrl, setDownloadUrl] = useState<string>("");
  const [email, setEmail] = useState<string>("");

  useEffect(() => {
    if (!sessionId) {
      setStatus("error");
      return;
    }

    const verify = async () => {
      try {
        const res = await fetch(
          `/api/verify?session_id=${encodeURIComponent(sessionId)}`
        );
        const data = await res.json();

        if (data.success) {
          setStatus("success");
          setDownloadUrl(data.downloadUrl || "/prompts/agent-prompt-pack.zip");
          setEmail(data.email || "");
        } else {
          setStatus("error");
        }
      } catch (err) {
        console.error(err);
        setStatus("error");
      }
    };

    verify();
  }, [sessionId]);

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-2 border-violet-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-zinc-400">Verifying your payment...</p>
        </div>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-6">
        <div className="max-w-md w-full text-center">
          <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-white mb-3">
            Something went wrong
          </h1>
          <p className="text-zinc-400 mb-8">
            We couldn&apos;t verify your payment. If you were charged, please contact
            support with your session ID:{" "}
            <span className="font-mono text-xs text-zinc-500 break-all">
              {sessionId}
            </span>
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="px-6 py-3 border border-zinc-700 text-zinc-300 rounded-xl hover:border-zinc-600 transition-colors"
            >
              Back to home
            </Link>
            <a
              href="mailto:support@agentpromptpack.com"
              className="px-6 py-3 bg-white text-black font-semibold rounded-xl hover:bg-zinc-100 transition-colors"
            >
              Contact support
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-6">
      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-lg w-full text-center">
        {/* Success icon */}
        <div className="w-20 h-20 bg-green-500/20 border border-green-500/30 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
          Payment successful!
        </h1>
        <p className="text-zinc-400 text-lg mb-2">
          Welcome to Agent Prompt Pack 🎉
        </p>
        {email && (
          <p className="text-zinc-600 text-sm mb-8">
            Receipt sent to {email}
          </p>
        )}

        {/* Download card */}
        <div className="glass-card rounded-2xl p-8 mb-6">
          <div className="flex items-center justify-center gap-3 mb-4">
            <svg className="w-6 h-6 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
            </svg>
            <span className="font-semibold text-white">Your download is ready</span>
          </div>
          <p className="text-zinc-400 text-sm mb-6">
            100+ AI Agent System Prompts · ZIP archive · ~2MB
          </p>
          <a
            href={downloadUrl}
            download="agent-prompt-pack.zip"
            className="block w-full py-4 px-6 bg-white text-black font-bold text-lg rounded-xl hover:bg-zinc-100 transition-colors text-center"
          >
            ⬇ Download Agent Prompt Pack
          </a>
        </div>

        <p className="text-zinc-600 text-sm">
          Download link is permanent — bookmark this page or save the URL.
        </p>

        <div className="mt-8 pt-8 border-t border-zinc-800">
          <Link
            href="/"
            className="text-zinc-500 hover:text-zinc-400 text-sm transition-colors"
          >
            ← Back to homepage
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
          <div className="w-12 h-12 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}
