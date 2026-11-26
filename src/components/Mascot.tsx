"use client";

import { useEffect, useRef, useState } from "react";

const tips = [
  "Hi! I'm Blackfoot, Abu's AI assistant! 🤖",
  "Looking for Abdul's resume? Grab it in the Hero section! 📄",
  "Check out JobShield & SIFense in Featured Projects! 💡",
  "Double-click me to see an acrobatic backflip! 🤸",
  "Click me to rocket straight back to the top! 🚀",
];

export default function Mascot() {
  const mascotRef = useRef<HTMLDivElement>(null);
  const [eyePosition, setEyePosition] = useState({ x: 0, y: 0 });
  const [expression, setExpression] = useState<"normal" | "happy" | "excited" | "surprised" | "wink">("normal");
  const [isClicked, setIsClicked] = useState(false);
  const [isJumping, setIsJumping] = useState(false);
  const [isFlipping, setIsFlipping] = useState(false);
  const [isFlying, setIsFlying] = useState(false);
  const [scrollTilt, setScrollTilt] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [tipIndex, setTipIndex] = useState(0);
  const [showBubble, setShowBubble] = useState(false);

  // Track cursor movement for eye-following and rotation
  useEffect(() => {
    // Random blink animation
    const blinkInterval = setInterval(() => {
      if (Math.random() > 0.7) {
        setExpression("wink");
        setTimeout(() => setExpression("normal"), 200);
      }
    }, 3200);

    // Random idle bounce
    const jumpInterval = setInterval(() => {
      if (Math.random() > 0.85 && !isFlipping) {
        setIsJumping(true);
        setTimeout(() => setIsJumping(false), 600);
      }
    }, 6000);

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

      // Subtle turn towards cursor
      const rotationAngle = ((e.clientX - mascotCenterX) / window.innerWidth) * 10;
      setRotation(rotationAngle);
    };

    // Scroll-Reactive Flight Mode (Feature 5)
    let lastScrollY = window.scrollY;
    let scrollTimeout: NodeJS.Timeout;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;

      if (Math.abs(delta) > 4) {
        setIsFlying(true);
        // Tilt forward when scrolling down, tilt back when scrolling up
        const tilt = Math.max(-18, Math.min(15, delta * 0.7));
        setScrollTilt(tilt);
      }

      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        setIsFlying(false);
        setScrollTilt(0);
      }, 180);
    };

    const handleInteraction = () => {
      setExpression("happy");
      setTimeout(() => setExpression("normal"), 1200);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    document.querySelectorAll("button, a, [draggable]").forEach((el) => {
      el.addEventListener("mouseenter", handleInteraction);
    });

    return () => {
      clearInterval(blinkInterval);
      clearInterval(jumpInterval);
      clearTimeout(scrollTimeout);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isFlipping]);

  // Click handler (Feature 2: Interactive Speech Bubble & Scroll to Top)
  const handleMascotClick = () => {
    setIsClicked(true);
    setExpression("excited");
    setIsJumping(true);

    // Show rotating tips
    setShowBubble(true);
    setTipIndex((prev) => (prev + 1) % tips.length);

    // If near bottom or clicking tip 4, scroll smoothly to top
    if (window.scrollY > 400 && tipIndex === 4) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    setTimeout(() => {
      setIsClicked(false);
      setIsJumping(false);
      setExpression("normal");
    }, 700);
  };

  // Double-Click 360° Backflip / Spin (Feature 4)
  const handleDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isFlipping) return;

    setIsFlipping(true);
    setExpression("excited");
    setShowBubble(true);

    setTimeout(() => {
      setIsFlipping(false);
      setExpression("normal");
    }, 750);
  };

  return (
    <div
      ref={mascotRef}
      onClick={handleMascotClick}
      onDoubleClick={handleDoubleClick}
      onMouseEnter={() => setShowBubble(true)}
      className={`fixed bottom-5 right-5 z-[100] cursor-pointer transition-transform duration-300 select-none group origin-bottom-right scale-[0.72] hover:scale-[0.78] ${isClicked ? "scale-[0.82]" : ""
        } ${isJumping ? "animate-jump" : ""} ${isFlipping ? "animate-backflip" : ""}`}
      style={{
        filter: "drop-shadow(0 10px 18px rgba(0, 0, 0, 0.45))",
        transform: `rotate(${rotation + scrollTilt}deg) ${isFlying ? "translateY(-6px)" : ""}`,
      }}
    >
      {/* Feature 2: Interactive Speech Bubble */}
      {showBubble && (
        <div
          onClick={(e) => {
            e.stopPropagation();
            if (tipIndex === 4) {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          className="absolute -top-20 right-0 w-52 bg-zinc-900/95 backdrop-blur-md text-zinc-300 border border-zinc-700/80 p-2.5 rounded-xl shadow-2xl animate-bubble-pop text-[11px] leading-snug tracking-normal cursor-pointer hover:border-zinc-500 transition-colors"
        >
          <div className="flex items-start justify-between gap-2">
            <span className="leading-relaxed font-normal">{tips[tipIndex]}</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowBubble(false);
              }}
              className="text-zinc-500 hover:text-white text-xs font-bold leading-none p-0.5"
              aria-label="Close"
            >
              ✕
            </button>
          </div>
          {/* Speech bubble pointer */}
          <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-zinc-900 border-r border-b border-zinc-700/80 transform rotate-45"></div>
        </div>
      )}

      {/* Mascot Body - Plushie Robot Character */}
      <div className="relative w-28 h-32">
        {/* Antenna with soft glow and radar pulse */}
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-0.5 h-5 bg-gradient-to-t from-zinc-400 to-transparent rounded-full">
          <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-zinc-200 rounded-full animate-pulse shadow-md shadow-zinc-300">
            {isFlying && (
              <span className="absolute inset-0 rounded-full bg-white/60 animate-ping"></span>
            )}
          </div>
        </div>

        {/* Main Body - Soft rounded plushie */}
        <div className={`relative w-28 h-28 bg-gradient-to-br from-zinc-500/80 via-zinc-400/70 to-zinc-600/80 rounded-[2.5rem] flex items-center justify-center shadow-lg ${isFlying ? "" : "animate-float-gentle"
          }`}>
          {/* Soft inner glow */}
          <div className="absolute inset-2 bg-gradient-to-br from-zinc-300/20 to-transparent rounded-[2rem]"></div>

          {/* Face area */}
          <div className="relative w-24 h-20 bg-zinc-900/90 rounded-[1.5rem] flex flex-col items-center justify-center overflow-hidden backdrop-blur-sm border border-zinc-700/50">
            {/* Subtle scan line */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-zinc-400/5 to-transparent animate-scan"></div>

            {/* Eyes Container */}
            <div className="flex gap-5 mb-1 z-10">
              {/* Left Eye */}
              <div className={`relative w-7 h-7 bg-zinc-200/90 rounded-2xl overflow-hidden transition-all duration-200 shadow-inner ${expression === "wink" ? "scale-y-0" : "scale-y-100"
                }`}>
                <div
                  className="absolute w-4 h-4 bg-zinc-800 rounded-xl top-1/2 left-1/2 transition-transform duration-100"
                  style={{
                    transform: `translate(calc(-50% + ${eyePosition.x}px), calc(-50% + ${eyePosition.y}px))`,
                  }}
                >
                  <div className="absolute w-2 h-2 bg-white rounded-lg top-0.5 left-0.5 animate-pulse"></div>
                </div>
              </div>

              {/* Right Eye */}
              <div className={`relative w-7 h-7 bg-zinc-200/90 rounded-2xl overflow-hidden transition-all duration-200 shadow-inner ${expression === "wink" ? "scale-y-0" : "scale-y-100"
                }`}>
                <div
                  className="absolute w-4 h-4 bg-zinc-800 rounded-xl top-1/2 left-1/2 transition-transform duration-100"
                  style={{
                    transform: `translate(calc(-50% + ${eyePosition.x}px), calc(-50% + ${eyePosition.y}px))`,
                  }}
                >
                  <div className="absolute w-2 h-2 bg-white rounded-lg top-0.5 left-0.5 animate-pulse"></div>
                </div>
              </div>
            </div>

            {/* Mouth */}
            <div className="mt-2 z-10">
              {expression === "normal" && (
                <div className="w-10 h-1.5 bg-zinc-300/80 rounded-full"></div>
              )}
              {expression === "happy" && (
                <div className="w-10 h-3 border-b-2 border-zinc-200 rounded-b-2xl"></div>
              )}
              {expression === "excited" && (
                <div className="w-7 h-7 bg-zinc-200 rounded-full animate-pulse flex items-center justify-center">
                  <div className="w-4 h-4 bg-zinc-900 rounded-full"></div>
                </div>
              )}
              {expression === "surprised" && (
                <div className="w-5 h-5 bg-zinc-300 rounded-full"></div>
              )}
            </div>

            {/* Floating screen dust particles */}
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-zinc-300/40 rounded-full animate-float-particle"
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
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-4 bg-gradient-to-b from-zinc-500 to-zinc-700 rounded-b-3xl"></div>

        {/* Feature 3: Rocket Booster / Thruster Hover Particles */}
        <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 flex items-center justify-center gap-6 pointer-events-none">
          {/* Left Thruster Flame */}
          <div className="relative flex flex-col items-center">
            <div
              className={`w-3.5 bg-gradient-to-b from-white via-zinc-300 to-transparent rounded-full animate-thruster transition-all duration-200 ${isFlying || isJumping ? "h-8 opacity-100 scale-125" : "h-5 opacity-70"
                }`}
            ></div>
            <div className="w-2 h-2 rounded-full bg-zinc-300/50 blur-[2px] animate-ping"></div>
          </div>

          {/* Right Thruster Flame */}
          <div className="relative flex flex-col items-center">
            <div
              className={`w-3.5 bg-gradient-to-b from-white via-zinc-300 to-transparent rounded-full animate-thruster transition-all duration-200 ${isFlying || isJumping ? "h-8 opacity-100 scale-125" : "h-5 opacity-70"
                }`}
            ></div>
            <div className="w-2 h-2 rounded-full bg-zinc-300/50 blur-[2px] animate-ping" style={{ animationDelay: "0.15s" }}></div>
          </div>
        </div>

        {/* Trailing energy glow underneath */}
        <div className={`absolute -bottom-6 left-1/2 -translate-x-1/2 w-16 h-3 bg-zinc-300/20 blur-md rounded-full transition-all duration-300 ${isFlying ? "opacity-100 scale-150" : "opacity-50"
          }`}></div>
      </div>

      {/* Tooltip Badge */}
      {!showBubble && (
        <div className="absolute -top-9 left-1/2 -translate-x-1/2 bg-zinc-900/95 text-zinc-300 text-[10px] px-2.5 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-zinc-700/80 shadow-lg backdrop-blur-sm">
          <div className="flex items-center gap-1.5">
            <span className="text-zinc-400">●</span>
            Blackfoot
          </div>
        </div>
      )}
    </div>
  );
}
