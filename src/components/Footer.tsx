export default function Footer() {
  return (
    <footer className="relative bg-gray-900 dark:bg-gray-900 light:bg-white border-t border-purple-500/20 dark:border-purple-500/20 light:border-purple-300/30 py-12 px-4 transition-colors duration-300">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        {/* Left */}
        <div>
          <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-4 hover:scale-110 transition-transform inline-block cursor-pointer font-[family-name:var(--font-orbitron)]">
            ARR
          </div>
          <p className="text-gray-400 dark:text-gray-400 light:text-gray-600">
            Full Stack Developer & AI Enthusiast crafting intelligent solutions for tomorrow.
          </p>
        </div>

        {/* Center */}
        <div>
          <h3 className="text-white dark:text-white light:text-gray-900 font-semibold mb-4">Quick Links</h3>
          <div className="space-y-2">
            {["Home", "About", "Skills", "Projects", "Experience", "Contact"].map(link => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="group block text-gray-400 dark:text-gray-400 light:text-gray-600 hover:text-purple-400 dark:hover:text-purple-400 light:hover:text-purple-600 transition-all hover:translate-x-2"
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
          <h3 className="text-white dark:text-white light:text-gray-900 font-semibold mb-4">Connect</h3>
          <div className="space-y-2">
            <a 
              href="https://www.linkedin.com/in/abdul-rahman-rizwan-a-r-392a62337/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="group flex items-center gap-2 text-gray-400 dark:text-gray-400 light:text-gray-600 hover:text-cyan-400 dark:hover:text-cyan-400 light:hover:text-cyan-600 transition-all"
            >
              <span className="group-hover:scale-125 group-hover:rotate-12 transition-all duration-300">🔗</span>
              LinkedIn
            </a>
            <a 
              href="https://github.com/introxxzz" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="group flex items-center gap-2 text-gray-400 dark:text-gray-400 light:text-gray-600 hover:text-purple-400 dark:hover:text-purple-400 light:hover:text-purple-600 transition-all"
            >
              <span className="group-hover:scale-125 group-hover:-rotate-12 transition-all duration-300">💻</span>
              GitHub
            </a>
            <a 
              href="mailto:abdulrahmanrizwan7@gmail.com" 
              className="group flex items-center gap-2 text-gray-400 dark:text-gray-400 light:text-gray-600 hover:text-cyan-400 dark:hover:text-cyan-400 light:hover:text-cyan-600 transition-all"
            >
              <span className="group-hover:scale-125 group-hover:rotate-12 transition-all duration-300">📧</span>
              Email
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-purple-500/10 dark:border-purple-500/10 light:border-purple-300/20 text-center text-gray-500 dark:text-gray-500 light:text-gray-600">
        <p>&copy; 2026 Abdul Rahman Rizwan. All rights reserved.</p>
        <p className="mt-2 text-sm">Designed & Built with React & Tailwind CSS</p>
      </div>
    </footer>
  );
}
