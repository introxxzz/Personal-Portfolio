"use client";

import { useEffect, useRef } from "react";

export default function WaveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true, desynchronized: true });
    if (!ctx) return;

    // Set canvas size to cover entire page
    const updateSize = () => {
      const width = window.innerWidth;
      const height = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight,
        document.documentElement.clientHeight
      );
      
      canvas.width = width;
      canvas.height = height;
    };

    updateSize();
    
    // Update on resize and scroll
    const handleResize = () => {
      updateSize();
    };
    
    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("scroll", handleResize, { passive: true });
    
    // Observe DOM changes to update canvas height
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(document.body);

    // Mouse tracking with scroll offset
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: e.clientX,
        y: e.clientY + window.scrollY,
      };
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // Wave parameters - distributed across entire page height
    const waves: Array<{
      baseY: number;
      length: number;
      amplitude: number;
      frequency: number;
      phase: number;
      speed: number;
      color: string;
      opacity: number;
    }> = [];

    // Initialize waves to cover full page
    const initWaves = () => {
      waves.length = 0;
      const waveCount = 12;
      const height = canvas.height;
      
      for (let i = 0; i < waveCount; i++) {
        waves.push({
          baseY: (height / waveCount) * i + height / (waveCount * 2),
          length: 0.01 + i * 0.001,
          amplitude: 40 + i * 8,
          frequency: 0.008 + i * 0.002,
          phase: Math.random() * Math.PI * 2,
          speed: 0.015 + i * 0.003,
          color: i % 2 === 0 ? "200, 200, 200" : "120, 120, 120", // grey or charcoal
          opacity: 0.12 - i * 0.008,
        });
      }
    };

    initWaves();

    let time = 0;

    const animate = () => {
      if (!ctx || !canvas) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      time += 0.01;

      waves.forEach((wave) => {
        ctx.beginPath();
        ctx.moveTo(0, wave.baseY);

        // Draw wave
        for (let x = 0; x < canvas.width; x += 5) {
          // Calculate distance from mouse
          const dx = mouseRef.current.x - x;
          const dy = mouseRef.current.y - wave.baseY;
          const distance = Math.sqrt(dx * dx + dy * dy);

          // Mouse influence
          const mouseInfluence = Math.max(0, 1 - distance / 300);
          const extraAmplitude = mouseInfluence * 60;

          const y =
            wave.baseY +
            Math.sin(x * wave.frequency + wave.phase + time * wave.speed) *
              (wave.amplitude + extraAmplitude);

          ctx.lineTo(x, y);
        }

        ctx.lineTo(canvas.width, wave.baseY);
        ctx.strokeStyle = `rgba(${wave.color}, ${wave.opacity + 0.15})`;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Fill below wave for depth
        ctx.lineTo(canvas.width, canvas.height);
        ctx.lineTo(0, canvas.height);
        ctx.closePath();
        ctx.fillStyle = `rgba(${wave.color}, ${wave.opacity})`;
        ctx.fill();

        // Update phase
        wave.phase += wave.speed;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      resizeObserver.disconnect();
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 pointer-events-none"
      style={{
        width: "100%",
        height: "100%",
        zIndex: 0,
        willChange: "transform",
        transform: "translateZ(0)",
      }}
    />
  );
}
