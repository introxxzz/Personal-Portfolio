"use client";

import { useEffect, useRef, useState } from "react";

export default function Mascot() {
  const mascotRef = useRef<HTMLDivElement>(null);
  const [eyePosition, setEyePosition] = useState({ x: 0, y: 0 });
  const [expression, setExpression] = useState<"normal" | "happy" | "excited" | "surprised" | "wink">("normal");
  const [isClicked, setIsClicked] = useState(false);
  const [isJumping, setIsJumping] = useState(false);
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    // Random blink animation
    const blinkInterval = setInterval(() => {
      if (Math.random() > 0.7) {
        setExpression("wink");
        setTimeout(() => setExpression("normal"), 200);
      }
    }, 3000);

    // Random jump animation
    const jumpInterval = setInterval(() => {
      if (Math.random() > 0.8) {
        setIsJumping(true);
        setTimeout(() => setIsJumping(false), 600);
      }
    }, 5000);

    const handleMouseMove = (e: MouseEvent) => {
      if (!mascotRef.current) return;

      const mascot = mascotRef.current.getBoundingClientRect();
      const mascotCenterX = mascot.left + mascot.width / 2;
      const mascotCenterY = mascot.top + mascot.height / 2;

      const angle = Math.atan2(e.clientY - mascotCenterY, e.clientX - mascotCenterX);
      const distance = Math.min(
        Math.sqrt(
          Math.pow(e.clientX - mascotCenterX, 2) + Math.pow(e.clientY - mascotCenterY, 2)
        ) / 15,
        10
      );

      setEyePosition({
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
      });

      // Slight rotation towards cursor
      const rotationAngle = ((e.clientX - mascotCenterX) / window.innerWidth) * 10;
      setRotation(rotationAngle);
    };

    const handleClick = (e: MouseEvent) => {
      setExpression("surprised");
      setTimeout(() => setExpression("normal"), 500);
    };

    const handleInteraction = () => {
      setExpression("happy");
      setTimeout(() => setExpression("normal"), 1000);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("click", handleClick);
    
    document.querySelectorAll("button, a, [draggable]").forEach((el) => {
      el.addEventListener("mouseenter", handleInteraction);
    });

    return () => {
      clearInterval(blinkInterval);
      clearInterval(jumpInterval);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("click", handleClick);
    };
  }, []);

  const handleMascotClick = () => {
    setIsClicked(true);
    setExpression("excited");
    setIsJumping(true);
    setTimeout(() => {
      setIsClicked(false);
      setIsJumping(false);
      setExpression("normal");
    }, 800);
  };

  return (
    <div
      ref={mascotRef}
      onClick={handleMascotClick}
      className={`fixed bottom-8 right-8 z-[100] cursor-pointer transition-all duration-300 ${
        isClicked ? "scale-125" : "scale-100"
      } ${isJumping ? "animate-jump" : ""} hover:scale-110 group`}
      style={{
        filter: "drop-shadow(0 10px 20px rgba(100, 100, 100, 0.3))",
        transform: `rotate(${rotation}deg)`,
      }}
    >
      {/* Mascot Body - Cute Plushie Character */}
      <div className="relative w-28 h-32">
        {/* Antenna with soft glow */}
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-0.5 h-5 bg-gradient-to-t from-gray-400/60 to-transparent rounded-full">
          <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-gray-300/70 rounded-full animate-pulse"></div>
        </div>

        {/* Main Body - Soft rounded plushie */}
        <div className="relative w-28 h-28 bg-gradient-to-br from-gray-400/70 via-gray-300/60 to-gray-500/70 rounded-[2.5rem] flex items-center justify-center shadow-lg animate-float-gentle">
          {/* Soft inner glow */}
          <div className="absolute inset-2 bg-gradient-to-br from-gray-200/20 to-transparent rounded-[2rem]"></div>

          {/* Face area */}
          <div className="relative w-24 h-20 bg-gray-800/80 rounded-[1.5rem] flex flex-col items-center justify-center overflow-hidden backdrop-blur-sm">
            {/* Subtle scan line */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-300/5 to-transparent animate-scan"></div>

            {/* Eyes Container */}
            <div className="flex gap-5 mb-1 z-10">
              {/* Left Eye - Soft rounded */}
              <div className={`relative w-7 h-7 bg-gray-200/80 rounded-2xl overflow-hidden transition-all duration-200 shadow-inner ${
                expression === "wink" ? "scale-y-0" : "scale-y-100"
              }`}>
                <div
                  className="absolute w-4 h-4 bg-gray-700 rounded-xl top-1/2 left-1/2 transition-transform duration-100"
                  style={{
                    transform: `translate(calc(-50% + ${eyePosition.x}px), calc(-50% + ${eyePosition.y}px))`,
                  }}
                >
                  <div className="absolute w-2 h-2 bg-gray-100 rounded-lg top-0.5 left-0.5 animate-pulse"></div>
                </div>
              </div>

              {/* Right Eye - Soft rounded */}
              <div className={`relative w-7 h-7 bg-gray-200/80 rounded-2xl overflow-hidden transition-all duration-200 shadow-inner ${
                expression === "wink" ? "scale-y-0" : "scale-y-100"
              }`}>
                <div
                  className="absolute w-4 h-4 bg-gray-700 rounded-xl top-1/2 left-1/2 transition-transform duration-100"
                  style={{
                    transform: `translate(calc(-50% + ${eyePosition.x}px), calc(-50% + ${eyePosition.y}px))`,
                  }}
                >
                  <div className="absolute w-2 h-2 bg-gray-100 rounded-lg top-0.5 left-0.5 animate-pulse"></div>
                </div>
              </div>
            </div>

            {/* Mouth - Soft expressions */}
            <div className="mt-2 z-10">
              {expression === "normal" && (
                <div className="w-10 h-1.5 bg-gray-300/70 rounded-full"></div>
              )}
              {expression === "happy" && (
                <div className="w-10 h-3 border-b-2 border-gray-300/70 rounded-b-2xl"></div>
              )}
              {expression === "excited" && (
                <div className="w-7 h-7 bg-gray-300/70 rounded-full animate-pulse"></div>
              )}
              {expression === "surprised" && (
                <div className="w-5 h-5 bg-gray-300/70 rounded-full"></div>
              )}
            </div>

            {/* Soft floating particles */}
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-gray-200/50 rounded-full animate-float-particle"
                  style={{
                    left: `${20 + i * 30}%`,
                    animationDelay: `${i * 0.5}s`,
                  }}
                ></div>
              ))}
            </div>
          </div>
        </div>

        {/* Soft bottom base */}
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-4 bg-gradient-to-b from-gray-400/60 to-gray-500/50 rounded-b-3xl"></div>

        {/* Gentle glow effect */}
        <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-gray-200/10 to-gray-300/10 animate-pulse-slow pointer-events-none"></div>
      </div>

      {/* Tooltip */}
      <div className="absolute -top-16 left-1/2 -translate-x-1/2 bg-gray-800/90 text-white text-xs px-4 py-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-gray-400/30 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <span className="text-gray-300">●</span>
          AI Assistant
        </div>
      </div>
    </div>
  );
}
