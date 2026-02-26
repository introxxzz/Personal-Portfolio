"use client";

import { useEffect, useState } from "react";

export default function LandingScreen() {
  const [currentStep, setCurrentStep] = useState(0);
  const [greeting, setGreeting] = useState("");
  const [typedText, setTypedText] = useState("");
  const fullText = "Full Stack Developer | AI Enthusiast";

  useEffect(() => {
    // Step 0: Type "Welcome to my Portfolio"
    if (currentStep === 0) {
      const welcomeText = "Welcome to my Portfolio";
      let i = 0;
      const interval = setInterval(() => {
        if (i <= welcomeText.length) {
          setGreeting(welcomeText.slice(0, i));
          i++;
        } else {
          clearInterval(interval);
          setTimeout(() => setCurrentStep(1), 1000);
        }
      }, 50);
      return () => clearInterval(interval);
    }

    // Step 1: Clear and show "Hello, I'm"
    if (currentStep === 1) {
      setGreeting("");
      setTimeout(() => {
        setGreeting("Hello, I'm");
        setTimeout(() => setCurrentStep(2), 800);
      }, 300);
    }

    // Step 2: Show name
    if (currentStep === 2) {
      setTimeout(() => setCurrentStep(3), 500);
    }

    // Step 3: Type title
    if (currentStep === 3) {
      let i = 0;
      const interval = setInterval(() => {
        if (i <= fullText.length) {
          setTypedText(fullText.slice(0, i));
          i++;
        } else {
          clearInterval(interval);
          setCurrentStep(4);
        }
      }, 80);
      return () => clearInterval(interval);
    }
  }, [currentStep]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:64px_64px]" />
      </div>

      {/* Floating Particles */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-purple-400/30 rounded-full animate-float"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${5 + Math.random() * 10}s`,
          }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 text-center px-4 w-full max-w-5xl">
        {/* Greeting */}
        {currentStep < 2 && (
          <div className="mb-8 text-2xl md:text-3xl text-gray-400 font-light font-[family-name:var(--font-orbitron)] min-h-[3rem] flex items-center justify-center">
            {greeting}
            {currentStep === 0 && <span className="animate-pulse ml-1">|</span>}
          </div>
        )}

        {/* Name Section */}
        {currentStep >= 2 && (
          <>
            {greeting && (
              <div className="mb-4 text-2xl md:text-3xl text-gray-400 font-light font-[family-name:var(--font-orbitron)] animate-fade-in">
                {greeting}
              </div>
            )}
            
            <div className="relative group mb-8">
              {/* Background Initials */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="text-[20rem] font-bold text-purple-500/5 group-hover:text-purple-500/10 transition-all duration-500 select-none font-[family-name:var(--font-orbitron)]">
                  AR
                </span>
              </div>

              {/* Name */}
              <h1 className="relative text-5xl md:text-7xl lg:text-8xl font-bold cursor-pointer font-[family-name:var(--font-orbitron)] animate-slide-up">
                <span className="inline-block hover:scale-110 hover:text-purple-400 transition-all duration-300 bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent">
                  Abdul Rahman Rizwan
                </span>
              </h1>
            </div>
          </>
        )}

        {/* Title */}
        {currentStep >= 3 && (
          <div className="text-xl md:text-2xl text-cyan-400 mb-12 min-h-[3rem] font-mono font-[family-name:var(--font-orbitron)] flex items-center justify-center">
            <span>{typedText}</span>
            {currentStep === 3 && <span className="animate-pulse ml-1">|</span>}
          </div>
        )}

        {/* Buttons */}
        {currentStep === 4 && (
          <div className="flex flex-wrap gap-4 justify-center animate-fade-in">
            <button
              onClick={() => scrollToSection("projects")}
              className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-full font-semibold overflow-hidden hover:scale-105 transition-all hover:shadow-2xl hover:shadow-purple-500/50 font-[family-name:var(--font-orbitron)]"
            >
              <span className="relative z-10">View Projects</span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>

            <a 
              href="https://drive.google.com/file/d/1AP5JMIvlq8mPBv8tL6rq9BeVMxc3B-pJ/view?usp=sharing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group px-8 py-4 border-2 border-purple-500 rounded-full font-semibold hover:bg-purple-500/20 hover:scale-105 transition-all hover:shadow-lg hover:shadow-purple-500/30 inline-flex items-center gap-2 font-[family-name:var(--font-orbitron)]"
            >
              Download Resume
              <span className="group-hover:rotate-90 transition-transform duration-300">↓</span>
            </a>

            <button
              onClick={() => scrollToSection("contact")}
              className="group px-8 py-4 bg-cyan-500 rounded-full font-semibold hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/50 transition-all relative overflow-hidden font-[family-name:var(--font-orbitron)]"
            >
              <span className="relative z-10">Hire Me</span>
              <div className="absolute inset-0 bg-cyan-600 scale-0 group-hover:scale-100 transition-transform duration-300 rounded-full" />
            </button>
          </div>
        )}
      </div>

      {/* Light Sweep */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-purple-500/10 to-transparent animate-sweep" />
      </div>
    </section>
  );
}
