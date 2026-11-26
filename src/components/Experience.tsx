"use client";

const experiences = [
  {
    role: "AI/ML Intern",
    company: "Micro IT",
    period: "Jun 2025 – Jul 2025",
    points: [
      "Built and tested machine-learning models for production use cases",
      "Assisted with data preprocessing, feature engineering, and model evaluation",
      "Contributed to practical ML workflows and deployment support",
    ],
  },
  {
    role: "UI/UX Design Intern",
    company: "CodeAlpha",
    period: "May 2026 – Jun 2026",
    points: [
      "Completed the virtual UI/UX Design Internship Program",
      "Applied modern interface and user experience design concepts through assigned activities and real-world tasks",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative min-h-screen py-20 px-4 transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-gray-100 via-gray-300 to-gray-500 bg-clip-text text-transparent tracking-widest">
          Experience
        </h2>

        <div className="relative">
          {/* Vertical Timeline */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gray-600 via-gray-400 to-gray-700" />

          {experiences.map((exp, idx) => (
            <div key={idx} className="relative pl-20 pb-12">
              {/* Timeline Node */}
              <div className="absolute left-5 top-2 w-6 h-6 rounded-full bg-gray-400 border-2 border-white shadow-lg shadow-gray-500/30 animate-pulse group-hover:scale-125 transition-transform" />

              {/* Content Card */}
              <div className="group backdrop-blur-xl bg-[#18181b]/90 p-8 rounded-2xl border border-zinc-700 hover:border-zinc-400 hover:scale-[1.02] transition-all duration-500 hover:shadow-2xl hover:shadow-zinc-700/30">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                  <h3 className="text-2xl font-bold text-white tracking-wider">{exp.role}</h3>
                  <span className="text-xs text-zinc-400 tracking-widest px-3 py-1 bg-zinc-800 rounded-full border border-zinc-700">{exp.period}</span>
                </div>
                <p className="text-zinc-400 text-lg mb-6 tracking-wide font-semibold">{exp.company}</p>
                <ul className="space-y-3">
                  {exp.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-3 text-zinc-300">
                      <span className="text-zinc-400 mt-1 group-hover:scale-125 transition-transform inline-block">▹</span>
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
