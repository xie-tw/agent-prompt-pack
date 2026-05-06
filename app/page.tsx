import Hero from "../components/Hero";
import Features from "../components/Features";
import Pricing from "../components/Pricing";
import FAQ from "../components/FAQ";

export default function Home() {
  return (
    <main>
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-zinc-800/50 bg-[#0a0a0a]/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-white">Agent Prompt Pack</span>
            <span className="hidden sm:inline px-2 py-0.5 text-xs bg-violet-500/20 text-violet-300 rounded-full border border-violet-500/30">
              v1.0
            </span>
          </div>
          <a
            href="#pricing"
            className="px-4 py-2 bg-white text-black text-sm font-semibold rounded-lg hover:bg-zinc-100 transition-colors"
          >
            Get Access — $15
          </a>
        </div>
      </nav>

      <Hero />
      <Features />
      <Pricing />
      <FAQ />

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-zinc-800/50">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-zinc-600 text-sm">
            © {new Date().getFullYear()} Agent Prompt Pack. All rights reserved.
          </div>
          <div className="flex items-center gap-6 text-sm text-zinc-600">
            <span>Secured by Stripe</span>
            <span>·</span>
            <a href="mailto:support@agentpromptpack.com" className="hover:text-zinc-400 transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
