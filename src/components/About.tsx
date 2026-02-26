"use client";

import { useState } from "react";

export default function About() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section id="about" className="relative min-h-screen flex items-center py-20 px-4 bg-gray-900">
      {/* Background Silhouette - Clearly Visible Grey */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <img
          src="/silhouette.png"
          alt=""
          className="w-auto h-full object-contain opacity-20"
          style={{
            filter: 'brightness(1.8) grayscale(1) contrast(0.8)',
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Image */}
        <div className="relative group">
          <div className="w-full aspect-square rounded-2xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 backdrop-blur-sm border border-purple-500/30 overflow-hidden hover:scale-105 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/30">
            <img 
              src="/profile.jpg" 
              alt="Abdul Rahman Rizwan" 
              className="w-full h-full object-cover object-top"
              style={{ objectPosition: 'center 20%' }}
            />
          </div>
        </div>

        {/* Content */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="backdrop-blur-xl bg-gray-800/40 p-8 rounded-2xl border border-purple-500/20 hover:border-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20"
        >
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-4">
            I'm Abdul Rahman Rizwan, a passionate Full Stack Developer and AI enthusiast with a deep interest in building intelligent, scalable systems.
          </p>
          <p className="text-gray-300 text-lg leading-relaxed mb-4">
            My expertise spans across modern web technologies, machine learning, and AI-driven solutions. I specialize in creating seamless user experiences while leveraging cutting-edge AI to solve complex problems.
          </p>
          <p className="text-gray-300 text-lg leading-relaxed">
            From adaptive learning systems to decentralized AI agents, I'm driven by the challenge of pushing technological boundaries and creating impactful solutions.
          </p>
        </div>
      </div>
    </section>
  );
}
