"use client";

const projects = [
  {
    title: "Policy Ledger Using Decentralized RL Agents",
    description: "Developed a decentralized system concept using Reinforcement Learning agents to manage and optimize policy decisions across distributed environments. Implemented multi-agent coordination concepts to support transparency, adaptability, and decision efficiency in dynamic environments.",
    stack: ["Reinforcement Learning", "Multi-Agent Systems", "Python", "Decentralized Systems"],
    link: null,
  },
  {
    title: "JobShield – Fake Job Detection",
    description: "Contributed to a fake-job detection system using a weighted ensemble of DistilBERT, XGBoost, and Logistic Regression. Used text and structured job-posting features; incorporated SHAP, SBERT, FAISS, and proposed ADWIN drift monitoring. Evaluation reported AUC-ROC 0.9827 and FAKE-class F1-score 0.8485 after one training epoch.",
    stack: ["DistilBERT", "XGBoost", "Logistic Regression", "SHAP", "SBERT", "FAISS", "Python"],
    link: "https://github.com/introxxzz/jobshield.git",
  },
  {
    title: "SIFense – Safety Precursor Analysis",
    description: "Worked on an AI/NLP solution to identify Serious Injury and Fatality precursors in unsafe-act, unsafe-condition, and near-miss reports. Solution concept includes Energy–Barrier scoring, causal-chain extraction, semantic matching, risk prioritization, and offline-first reporting. Selected for Round 2 of Smart India Hackathon 2026.",
    stack: ["AI / NLP", "Energy-Barrier Scoring", "Semantic Matching", "Risk Prioritization", "Python"],
    link: "https://github.com/introxxzz/SIFense.git",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative min-h-screen py-20 px-4 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent tracking-widest">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group relative backdrop-blur-xl bg-[#18181b]/90 p-8 rounded-2xl border border-zinc-700 hover:border-zinc-400 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-zinc-700/20 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-zinc-200 transition-colors tracking-wide">
                  {project.title}
                </h3>
                <p className="text-zinc-400 mb-6 leading-relaxed text-sm">
                  {project.description}
                </p>
              </div>
              <div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs bg-zinc-800 text-zinc-300 rounded-md border border-zinc-700 hover:border-zinc-400 hover:bg-zinc-700 transition-all duration-300 font-medium tracking-wider"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-300 group-hover:text-white font-semibold flex items-center gap-2 group-hover:gap-3 transition-all tracking-wider text-sm hover:underline"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>
                    <span>Project Overview</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </a>
                ) : (
                  <div className="text-zinc-500 font-semibold flex items-center gap-2 tracking-wider text-sm">
                    <span>Project Overview</span>
                    <span>—</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
