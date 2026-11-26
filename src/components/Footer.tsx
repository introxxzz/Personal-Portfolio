export default function Footer() {
  return (
    <footer className="relative border-t border-zinc-800 py-12 px-4 transition-colors duration-300">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        {/* Left */}
        <div>
          <div className="text-3xl font-bold bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent mb-4 hover:scale-105 transition-transform inline-block cursor-pointer tracking-widest">
            ARR
          </div>
          <p className="text-zinc-400 text-sm leading-relaxed">
            Computer Science & Engineering Student | AI/ML & Full Stack Development. Building practical, scalable AI solutions.
          </p>
        </div>

        {/* Center */}
        <div>
          <h3 className="text-white font-bold mb-4 tracking-wider text-base">Quick Links</h3>
          <div className="space-y-2">
            {["Home", "Skills", "Projects", "Experience", "Contact"].map(link => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="group block text-zinc-400 hover:text-white transition-all hover:translate-x-2 text-sm tracking-wide"
              >
                <span className="inline-flex items-center gap-2">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                  {link}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Right */}
        <div>
          <h3 className="text-white font-bold mb-4 tracking-wider text-base">Connect</h3>
          <div className="space-y-2">
            <a 
              href="https://www.linkedin.com/in/abdul-rahman-rizwan-a-r-392a62337/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="group flex items-center gap-2 text-zinc-400 hover:text-white transition-all text-sm tracking-wide"
            >
              <span className="group-hover:scale-110 transition-transform duration-300">🔗</span>
              LinkedIn
            </a>
            <a 
              href="https://github.com/introxxzz" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="group flex items-center gap-2 text-zinc-400 hover:text-white transition-all text-sm tracking-wide"
            >
              <span className="group-hover:scale-110 transition-transform duration-300">💻</span>
              GitHub
            </a>
            <a 
              href="mailto:abdulrahmanrizwan7@gmail.com" 
              className="group flex items-center gap-2 text-zinc-400 hover:text-white transition-all text-sm tracking-wide"
            >
              <span className="group-hover:scale-110 transition-transform duration-300">📧</span>
              Email
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-zinc-800/80 text-center text-zinc-500 text-xs tracking-widest">
        <p>&copy; 2026 Abdul Rahman Rizwan A R. All rights reserved.</p>
        <p className="mt-2 text-zinc-600">Designed & Built with Next.js & Tailwind CSS</p>
      </div>
    </footer>
  );
}
