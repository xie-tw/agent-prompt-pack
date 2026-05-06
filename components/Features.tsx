const categories = [
  {
    icon: "💻",
    name: "Coding Assistant",
    count: "18 prompts",
    description:
      "Senior engineer, code reviewer, debugger, refactoring expert, test writer, and more.",
    color: "from-blue-500/20 to-cyan-500/10",
    border: "border-blue-500/20",
  },
  {
    icon: "✍️",
    name: "Writing & Content",
    count: "20 prompts",
    description:
      "Copywriter, editor, SEO writer, storyteller, email composer, social media manager.",
    color: "from-pink-500/20 to-rose-500/10",
    border: "border-pink-500/20",
  },
  {
    icon: "📊",
    name: "Data Analysis",
    count: "16 prompts",
    description:
      "SQL analyst, chart interpreter, data storyteller, insight extractor, report writer.",
    color: "from-green-500/20 to-emerald-500/10",
    border: "border-green-500/20",
  },
  {
    icon: "🎧",
    name: "Customer Support",
    count: "15 prompts",
    description:
      "Empathetic support agent, ticket triager, FAQ responder, escalation handler.",
    color: "from-orange-500/20 to-amber-500/10",
    border: "border-orange-500/20",
  },
  {
    icon: "🔍",
    name: "Research & Summary",
    count: "17 prompts",
    description:
      "Deep researcher, document summarizer, competitive analyst, literature reviewer.",
    color: "from-violet-500/20 to-purple-500/10",
    border: "border-violet-500/20",
  },
  {
    icon: "⚡",
    name: "Productivity",
    count: "14 prompts",
    description:
      "Task planner, meeting summarizer, decision helper, GTD coach, email triage assistant.",
    color: "from-yellow-500/20 to-lime-500/10",
    border: "border-yellow-500/20",
  },
];

const promptPreviews = [
  {
    category: "Coding Assistant",
    title: "Senior Code Reviewer",
    preview:
      `You are an expert senior software engineer with 15+ years of experience across multiple tech stacks. Your role is to perform thorough, constructive code reviews that help developers level up their skills. When reviewing code, you analyze: correctness and edge cases, performance implications, security vulnerabilities, code readability and maintainability...`,
  },
  {
    category: "Writing & Content",
    title: "Conversion Copywriter",
    preview:
      `You are a world-class direct response copywriter trained in the principles of Ogilvy, Halbert, and Kennedy. Your mission is to craft compelling copy that converts readers into buyers by speaking directly to their deepest desires and fears. Always lead with the most powerful benefit, use specific numbers and proof elements...`,
  },
  {
    category: "Research & Summary",
    title: "Deep Research Analyst",
    preview:
      `You are a systematic research analyst combining the rigor of academic research with the clarity of executive communication. When given a research topic, you: deconstruct the question into key sub-questions, identify the most credible sources and evidence types, analyze conflicting viewpoints with intellectual honesty...`,
  },
];

export default function Features() {
  return (
    <>
      {/* Categories Section */}
      <section className="py-24 px-6 border-t border-zinc-800/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Every use case, covered.
            </h2>
            <p className="text-zinc-400 text-lg max-w-xl mx-auto">
              100+ prompts organized across 6 essential categories, ready to
              drop into any AI workflow.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat) => (
              <div
                key={cat.name}
                className={`relative p-6 rounded-2xl border ${cat.border} bg-gradient-to-br ${cat.color} hover:scale-[1.02] transition-transform duration-200`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">{cat.icon}</span>
                  <div>
                    <h3 className="font-semibold text-white">{cat.name}</h3>
                    <span className="text-xs text-zinc-500">{cat.count}</span>
                  </div>
                </div>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {cat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prompt Previews Section */}
      <section className="py-24 px-6 border-t border-zinc-800/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              See what&apos;s inside.
            </h2>
            <p className="text-zinc-400 text-lg">
              A sneak peek at the quality and depth of each prompt.
            </p>
          </div>

          <div className="space-y-4">
            {promptPreviews.map((prompt) => (
              <div
                key={prompt.title}
                className="relative glass-card rounded-2xl p-6 overflow-hidden"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-2.5 py-0.5 text-xs font-medium bg-zinc-800 text-zinc-400 rounded-full border border-zinc-700">
                    {prompt.category}
                  </span>
                  <h3 className="font-semibold text-white">{prompt.title}</h3>
                </div>

                <div className="relative">
                  {/* Visible text */}
                  <p className="text-sm text-zinc-400 leading-relaxed font-mono">
                    {prompt.preview.slice(0, 120)}
                  </p>

                  {/* Blurred overlay */}
                  <div className="relative mt-0">
                    <p className="text-sm text-zinc-400 leading-relaxed font-mono blur-sm select-none">
                      {prompt.preview.slice(120)}...and much more detailed
                      instructions covering edge cases, output format
                      requirements, tone calibration, and specific behavioral
                      guidelines that make this prompt production-ready.
                    </p>
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-zinc-900/60 to-zinc-900 flex items-end justify-center pb-4">
                      <span className="text-xs text-zinc-500 flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                        </svg>
                        Unlock full prompt with purchase
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
