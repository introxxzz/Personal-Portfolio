"use client";

import { useState, useRef } from "react";
import OrbitingSkills from "./ui/orbiting-skills";

const skillCategories = {
  "Programming": [
    { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
    { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
    { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
    { name: "SQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  ],
  "Frontend": [
    { name: "React.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
    { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
    { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
    { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  ],
  "Backend": [
    { name: "Firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
    { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  ],
  "AI / ML": [
    { name: "TensorFlow", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
    { name: "PyTorch", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg" },
    { name: "Scikit-learn", icon: "https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg" },
    { name: "NLP", icon: "https://cdn-icons-png.flaticon.com/512/2103/2103633.png" },
  ],
  "Tools": [
    { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
    { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
    { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
    { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
  ],
};

export default function Skills() {
  const [draggedSkill, setDraggedSkill] = useState<{ name: string; category: string } | null>(null);
  const [positions, setPositions] = useState<Record<string, { x: number; y: number }>>({});
  const dragStartPos = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const handleDragStart = (e: React.DragEvent, skill: string, category: string) => {
    setDraggedSkill({ name: skill, category });
    dragStartPos.current = { x: e.clientX, y: e.clientY };
  };

  const handleDrag = (e: React.DragEvent, skill: string) => {
    if (e.clientX === 0 && e.clientY === 0) return;
    const deltaX = e.clientX - dragStartPos.current.x;
    const deltaY = e.clientY - dragStartPos.current.y;
    
    // Limit drag distance
    const maxDistance = 50;
    const limitedX = Math.max(-maxDistance, Math.min(maxDistance, deltaX));
    const limitedY = Math.max(-maxDistance, Math.min(maxDistance, deltaY));
    
    setPositions(prev => ({
      ...prev,
      [skill]: { x: limitedX, y: limitedY }
    }));
  };

  const handleDragEnd = (skill: string) => {
    setDraggedSkill(null);
    // Snap back animation
    setTimeout(() => {
      setPositions(prev => ({
        ...prev,
        [skill]: { x: 0, y: 0 }
      }));
    }, 100);
  };

  return (
    <section id="skills" className="relative min-h-screen py-20 px-4 bg-gradient-to-b from-gray-900 to-gray-800">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
          Technical Skills
        </h2>

        {/* Orbiting Skills Visualization */}
        <div className="flex justify-center mb-20">
          <div className="w-full max-w-2xl h-[500px] flex items-center justify-center">
            <OrbitingSkills />
          </div>
        </div>

        {/* Technical Skills */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(skillCategories).map(([category, skills]) => (
            <div
              key={category}
              className="group backdrop-blur-xl bg-gray-800/40 p-6 rounded-2xl border border-purple-500/20 hover:border-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20"
            >
              <h4 className="text-xl font-semibold mb-6 text-purple-400 flex items-center gap-2">
                <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
                {category}
              </h4>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill) => {
                  const pos = positions[skill.name] || { x: 0, y: 0 };
                  return (
                    <div
                      key={skill.name}
                      draggable
                      onDragStart={(e) => handleDragStart(e, skill.name, category)}
                      onDrag={(e) => handleDrag(e, skill.name)}
                      onDragEnd={() => handleDragEnd(skill.name)}
                      className={`group/skill relative px-4 py-2 bg-gray-900/60 backdrop-blur-sm rounded-xl border border-gray-700 hover:border-purple-500 hover:bg-purple-500/10 hover:scale-110 hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300 cursor-move ${
                        draggedSkill?.name === skill.name ? "opacity-50" : ""
                      }`}
                      style={{
                        transform: `translate(${pos.x}px, ${pos.y}px) rotateY(${pos.x * 0.5}deg) rotateX(${-pos.y * 0.5}deg)`,
                        transition: draggedSkill?.name === skill.name ? "none" : "transform 0.3s ease-out"
                      }}
                    >
                      <div className="flex items-center gap-2">
                        <img 
                          src={skill.icon} 
                          alt={skill.name}
                          className="w-6 h-6 group-hover/skill:scale-125 group-hover/skill:rotate-12 transition-all duration-300"
                          style={{ filter: "drop-shadow(0 0 8px rgba(168, 85, 247, 0.4))" }}
                        />
                        <span className="text-sm text-gray-200 font-medium group-hover/skill:text-purple-300 transition-colors">
                          {skill.name}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
