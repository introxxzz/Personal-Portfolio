"use client";

const projects = [
  {
    title: "AI-Driven Adaptive Pedagogy Engine",
    description: "An intelligent system that personalizes teaching strategies based on learner performance and behavioral patterns. Designed to adapt dynamically and improve educational outcomes through AI-driven insights.",
    stack: ["Python", "Machine Learning", "Data Analysis"],
  },
  {
    title: "Policy Ledger Using Decentralized RL Agents",
    description: "A decentralized decision-making framework leveraging multi-agent Reinforcement Learning for policy optimization. Built to enhance adaptability, transparency, and coordination in distributed environments.",
    stack: ["Python", "Reinforcement Learning", "Multi-Agent Systems"],
  },
  {
    title: "AI-Powered Crop Yield Prediction & Optimization",
    description: "Predictive modeling system designed to forecast crop yields and optimize farming strategies. Focused on improving productivity using data-driven agricultural insights.",
    stack: ["Python", "Machine Learning", "Predictive Analytics"],
  },
  {
    title: "Fake Job Detection using BERT",
    description: "NLP-based fraud detection system identifying fake job postings using transformer-based text classification. Improved classification reliability using class imbalance handling techniques.",
    stack: ["BERT", "Python", "SMOTE/SMOTENC", "Scikit-learn"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative min-h-screen py-20 px-4 bg-gray-900 dark:bg-gray-900 light:bg-gradient-to-b light:from-white light:to-purple-50 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group relative backdrop-blur-xl bg-gray-800/40 dark:bg-gray-800/40 light:bg-white/90 p-8 rounded-2xl border border-purple-500/20 dark:border-purple-500/20 light:border-purple-300 hover:border-cyan-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/30 cursor-pointer"
            >
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-cyan-500/0 group-hover:from-purple-500/10 group-hover:to-cyan-500/10 rounded-2xl transition-all duration-500" />

              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-4 text-white dark:text-white light:text-gray-900 group-hover:text-purple-300 dark:group-hover:text-purple-300 light:group-hover:text-purple-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 dark:text-gray-400 light:text-gray-700 mb-6 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="group/tag px-3 py-1 text-sm bg-purple-500/20 dark:bg-purple-500/20 light:bg-purple-100 text-purple-300 dark:text-purple-300 light:text-purple-700 rounded-full border border-purple-500/30 dark:border-purple-500/30 light:border-purple-300 hover:scale-110 hover:rotate-3 transition-all duration-300 cursor-pointer"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <button className="text-cyan-400 dark:text-cyan-400 light:text-cyan-600 hover:text-cyan-300 dark:hover:text-cyan-300 light:hover:text-cyan-700 font-semibold flex items-center gap-2 group-hover:gap-4 transition-all">
                  View Details
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
