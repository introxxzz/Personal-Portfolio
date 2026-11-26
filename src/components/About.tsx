"use client";

export default function About() {
  return (
    <section id="about" className="relative min-h-screen flex items-center py-20 px-4 bg-[#0c0c0e]">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Image */}
        <div className="relative group">
          <div className="w-full aspect-square rounded-2xl bg-[#18181b]/80 backdrop-blur-sm border border-zinc-700 overflow-hidden hover:scale-105 transition-all duration-500 hover:shadow-2xl hover:shadow-zinc-700/30">
            <img 
              src="/profile.jpg" 
              alt="Abdul Rahman Rizwan" 
              className="w-full h-full object-cover object-top"
              style={{ objectPosition: 'center 20%' }}
            />
          </div>
        </div>

        {/* Content */}
        <div className="backdrop-blur-xl bg-[#18181b]/80 p-8 rounded-2xl border border-zinc-700 hover:border-zinc-400 transition-all duration-500 hover:shadow-2xl hover:shadow-zinc-700/20">
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent tracking-widest">
            About Me
          </h2>
          <p className="text-zinc-300 text-lg leading-relaxed mb-4">
            I'm Abdul Rahman Rizwan A R, a Computer Science & Engineering student at RMK Engineering College, Chennai, with strong foundations in Artificial Intelligence, Machine Learning, and Full Stack Development.
          </p>
          <p className="text-zinc-300 text-lg leading-relaxed mb-4">
            Experienced in developing practical AI applications, including fake-job detection systems (JobShield) and industrial safety-precursor analysis (SIFense). Seeking opportunities to apply programming, data science, and web technology skills to practical, scalable solutions.
          </p>
          <p className="text-zinc-300 text-lg leading-relaxed">
            From multi-agent reinforcement learning policy ledgers to robust full-stack architectures, I build scalable systems with proven hackathon achievements, including Smart India Hackathon 2026 (Round 2) and HackNexa by Google.
          </p>
        </div>
      </div>
    </section>
  );
}
