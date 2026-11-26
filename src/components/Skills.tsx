"use client";

import { useState, useRef } from "react";
import OrbitingSkills from "./ui/orbiting-skills";

const skillCategories = {
  "Programming & Web": [
    { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
    { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
    { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
    { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  ],
  "AI & Machine Learning": [
    { name: "NLP", icon: "https://cdn-icons-png.flaticon.com/512/2103/2103633.png" },
    { name: "DistilBERT", icon: "https://cdn-icons-png.flaticon.com/512/8618/8618881.png" },
    { name: "XGBoost", icon: "https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg" },
    { name: "SBERT", icon: "https://cdn-icons-png.flaticon.com/512/2103/2103633.png" },
    { name: "Scikit-learn", icon: "https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg" },
  ],
  "Data Science & Tools": [
    { name: "Pandas", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg" },
    { name: "NumPy", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg" },
    { name: "SHAP", icon: "https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg" },
    { name: "FAISS", icon: "https://cdn-icons-png.flaticon.com/512/8618/8618881.png" },
    { name: "Data Preprocessing", icon: "https://cdn-icons-png.flaticon.com/512/2103/2103633.png" },
  ],
  "Backend & Databases": [
    { name: "FastAPI", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" },
    { name: "SQLite", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg" },
  ],
  "Development Areas": [
    { name: "Full Stack Dev", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "UI/UX Design", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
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
    <section id="skills" className="relative min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent tracking-widest">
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
              className="group backdrop-blur-xl bg-[#18181b]/90 p-6 rounded-2xl border border-zinc-700 hover:border-zinc-400 transition-all duration-500 hover:shadow-2xl hover:shadow-zinc-700/20"
            >
              <h4 className="text-lg font-bold mb-6 text-zinc-200 flex items-center gap-2 tracking-wider">
                <span className="w-2 h-2 bg-zinc-400 rounded-full animate-pulse"></span>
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
                      className={`group/skill relative px-4 py-2 bg-zinc-900/90 backdrop-blur-sm rounded-xl border border-zinc-700 hover:border-zinc-400 hover:bg-zinc-800 hover:scale-105 hover:shadow-lg hover:shadow-zinc-700/30 transition-all duration-300 cursor-move ${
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
                          className="w-5 h-5 group-hover/skill:scale-110 transition-all duration-300"
                          style={{ filter: "drop-shadow(0 0 6px rgba(220, 220, 220, 0.2))" }}
                        />
                        <span className="text-xs text-zinc-300 font-semibold tracking-wider group-hover/skill:text-white transition-colors">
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
