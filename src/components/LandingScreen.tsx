"use client";

export default function LandingScreen() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center py-24 md:py-28 px-4 sm:px-6 overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#52525b20_1px,transparent_1px),linear-gradient(to_bottom,#52525b20_1px,transparent_1px)] bg-[size:56px_56px]" />
      </div>

      {/* Floating Ambient Particles */}
      {[...Array(16)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-zinc-400/25 rounded-full animate-float pointer-events-none"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${6 + Math.random() * 8}s`,
          }}
        />
      ))}

      {/* Light Sweep Effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-zinc-500/5 to-transparent animate-sweep" />
      </div>

      {/* Main Unified Content Grid */}
      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
        {/* Left Side: Profile Photo */}
        <div className="md:col-span-5 lg:col-span-4 flex justify-center">
          <div className="relative group w-64 h-64 sm:w-72 sm:h-72 md:w-full max-w-[320px] aspect-square">
            {/* Subtle glow underneath */}
            <div className="absolute -inset-1.5 rounded-3xl bg-zinc-500/10 blur-xl group-hover:bg-zinc-400/20 transition-all duration-500"></div>

            {/* Photo Card Frame */}
            <div className="w-full h-full rounded-3xl bg-[#18181b]/90 border border-zinc-700/80 p-2.5 shadow-2xl shadow-zinc-950/80 overflow-hidden hover:border-zinc-500 transition-all duration-500 hover:scale-[1.02]">
              <img 
                src="/profile.jpg" 
                alt="Abdul Rahman Rizwan" 
                className="w-full h-full object-cover object-top rounded-2xl"
                style={{ objectPosition: 'center 20%' }}
              />
            </div>
          </div>
        </div>

        {/* Right Side: Introduction + Buttons + About Me Summary */}
        <div className="md:col-span-7 lg:col-span-8 flex flex-col justify-center text-left">
          {/* Introduction */}
          <div className="mb-6">
            <p className="text-zinc-400 text-xs sm:text-sm tracking-widest font-light mb-1">
              Hello, I'm
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-wide mb-2 bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
              Abdul Rahman Rizwan
            </h1>
            <p className="text-xs sm:text-sm text-zinc-300 font-medium tracking-wider">
              Computer Science & Engineering | AI/ML & Full Stack Development
            </p>
          </div>

          {/* Navigation & Action Buttons */}
          <div className="flex flex-wrap gap-3 mb-6">
            <button
              onClick={() => scrollToSection("projects")}
              className="px-6 py-2.5 bg-zinc-200 text-zinc-950 rounded-full font-bold text-xs tracking-widest hover:bg-white hover:scale-105 transition-all shadow-md shadow-zinc-400/20"
            >
              View Projects
            </button>

            <a 
              href="https://drive.google.com/file/d/1eL73Rkroa26W1cY9UyhwX27kwRRv0W3n/view?usp=sharing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-2.5 border border-zinc-600 text-zinc-200 rounded-full font-bold text-xs tracking-widest hover:bg-zinc-800 hover:border-zinc-400 hover:scale-105 transition-all inline-flex items-center gap-1.5"
            >
              Download Resume
              <span className="text-sm">↓</span>
            </a>

            <button
              onClick={() => scrollToSection("contact")}
              className="px-6 py-2.5 bg-zinc-800 text-zinc-200 border border-zinc-700 rounded-full font-bold text-xs tracking-widest hover:bg-zinc-700 hover:border-zinc-500 hover:scale-105 transition-all"
            >
              Hire Me
            </button>
          </div>

          {/* About Me Summary (Integrated in Right Column) */}
          <div className="backdrop-blur-xl bg-[#18181b]/70 border border-zinc-800/90 rounded-2xl p-5 sm:p-6 shadow-xl">
            <h2 className="text-lg sm:text-xl font-bold mb-3 bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent tracking-wider">
              About Me
            </h2>
            <div className="space-y-3 text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
              <p>
                I'm Abdul Rahman Rizwan A R, a Computer Science & Engineering student at RMK Engineering College, Chennai, with strong foundations in Artificial Intelligence, Machine Learning, and Full Stack Development.
              </p>
              <p>
                Experienced in developing practical AI applications, including fake-job detection systems (JobShield) and industrial safety-precursor analysis (SIFense). Seeking opportunities to apply programming, data science, and web technology skills to practical, scalable solutions.
              </p>
              <p>
                From multi-agent reinforcement learning policy ledgers to robust full-stack architectures, I build scalable systems with proven hackathon achievements, including Smart India Hackathon 2026 (Round 2) and HackNexa by Google.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
