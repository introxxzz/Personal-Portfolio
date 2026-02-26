"use client";

import { useEffect, useRef } from "react";

export default function CursorEffect() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<HTMLDivElement[]>([]);
  const mousePos = useRef({ x: 0, y: 0 });
  const cursorPos = useRef({ x: 0, y: 0 });
  const trailPositions = useRef(Array(6).fill(null).map(() => ({ x: 0, y: 0 })));
  const rafId = useRef<number>();
  const lastTime = useRef(performance.now());

  useEffect(() => {
    const targetFPS = 60;
    const frameTime = 1000 / targetFPS;

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    const animate = (currentTime: number) => {
      const deltaTime = currentTime - lastTime.current;

      if (deltaTime >= frameTime) {
        lastTime.current = currentTime - (deltaTime % frameTime);

        // Smooth cursor follow
        const ease = 0.2;
        cursorPos.current.x += (mousePos.current.x - cursorPos.current.x) * ease;
        cursorPos.current.y += (mousePos.current.y - cursorPos.current.y) * ease;

        if (cursorRef.current) {
          cursorRef.current.style.transform = `translate3d(${cursorPos.current.x}px, ${cursorPos.current.y}px, 0) translate(-50%, -50%)`;
        }

        // Trail follow
        trailPositions.current[0] = { ...cursorPos.current };
        
        for (let i = 1; i < trailPositions.current.length; i++) {
          const prev = trailPositions.current[i - 1];
          const curr = trailPositions.current[i];
          const trailEase = 0.25;
          
          trailPositions.current[i] = {
            x: curr.x + (prev.x - curr.x) * trailEase,
            y: curr.y + (prev.y - curr.y) * trailEase,
          };

          if (trailRefs.current[i]) {
            const opacity = (1 - i / trailPositions.current.length) * 0.4;
            trailRefs.current[i].style.transform = `translate3d(${trailPositions.current[i].x}px, ${trailPositions.current[i].y}px, 0) translate(-50%, -50%)`;
            trailRefs.current[i].style.opacity = `${opacity}`;
          }
        }
      }

      rafId.current = requestAnimationFrame(animate);
    };

    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
      }
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="pointer-events-none fixed w-5 h-5 rounded-full border-2 border-purple-500/60 z-[9999]"
        style={{ 
          willChange: "transform",
          transform: "translate3d(0, 0, 0) translate(-50%, -50%)",
        }}
      />
      {Array(6).fill(0).map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            if (el) trailRefs.current[i] = el;
          }}
          className="pointer-events-none fixed w-1.5 h-1.5 rounded-full bg-cyan-400/40 z-[9998]"
          style={{ 
            willChange: "transform, opacity",
            transform: "translate3d(0, 0, 0) translate(-50%, -50%)",
          }}
        />
      ))}
    </>
  );
}
