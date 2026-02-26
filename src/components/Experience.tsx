"use client";

const experiences = [
  {
    role: "Full Stack Development Intern",
    company: "MICRO IT",
    points: [
      "Real-time web application development",
      "Frontend-backend integration",
      "Deployment workflow exposure",
      "Scalable architecture understanding",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative min-h-screen py-20 px-4 bg-gradient-to-b from-gray-800 to-gray-900 dark:from-gray-800 dark:to-gray-900 light:from-cyan-50 light:to-purple-50 transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
          Experience
        </h2>

        <div className="relative">
          {/* Vertical Timeline */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-cyan-500 to-purple-500" />

          {experiences.map((exp, idx) => (
            <div key={idx} className="relative pl-20 pb-12">
              {/* Timeline Node */}
              <div className="absolute left-5 top-2 w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 shadow-lg shadow-purple-500/50 animate-pulse group-hover:scale-125 transition-transform" />

              {/* Content Card */}
              <div className="group backdrop-blur-xl bg-gray-800/60 dark:bg-gray-800/60 light:bg-white/90 p-8 rounded-2xl border border-purple-500/30 dark:border-purple-500/30 light:border-purple-300 hover:border-cyan-500/50 hover:scale-105 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/30">
                <h3 className="text-2xl font-bold text-white dark:text-white light:text-gray-900 mb-2">{exp.role}</h3>
                <p className="text-cyan-400 dark:text-cyan-400 light:text-cyan-600 text-lg mb-6">{exp.company}</p>
                <ul className="space-y-3">
                  {exp.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-300 dark:text-gray-300 light:text-gray-700">
                      <span className="text-purple-400 dark:text-purple-400 light:text-purple-600 mt-1 group-hover:scale-125 transition-transform inline-block">▹</span>
                      <span>{point}</span>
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
