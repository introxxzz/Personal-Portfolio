"use client";

import { useEffect, useRef } from "react";

export default function DotGridBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const animationRef = useRef<number>();
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    // ── Grid config ──
    const DOT_SPACING = 32;
    const DOT_BASE_RADIUS = 1.2;
    const DOT_MAX_RADIUS = 2.8;
    const CURSOR_RADIUS = 180; // px influence zone
    const BASE_ALPHA = 0.18;
    const MAX_ALPHA = 0.7;
    const PULSE_SPEED = 0.015;
    const BG_COLOR = "#0c0c0e";

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseLeave = () => {
      mouseRef.current = { x: -9999, y: -9999 };
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    // ── Animation loop ──
    const animate = () => {
      if (!ctx || !canvas) return;

      const w = window.innerWidth;
      const h = window.innerHeight;
      timeRef.current += PULSE_SPEED;
      const time = timeRef.current;

      // Clear with background color
      ctx.fillStyle = BG_COLOR;
      ctx.fillRect(0, 0, w, h);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      const cols = Math.ceil(w / DOT_SPACING) + 1;
      const rows = Math.ceil(h / DOT_SPACING) + 1;
      const offsetX = (w % DOT_SPACING) / 2;
      const offsetY = (h % DOT_SPACING) / 2;

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x = offsetX + col * DOT_SPACING;
          const y = offsetY + row * DOT_SPACING;

          // Distance from cursor
          const dx = x - mx;
          const dy = y - my;
          const dist = Math.sqrt(dx * dx + dy * dy);

          // Proximity factor (0 = far, 1 = on cursor)
          const proximity = Math.max(0, 1 - dist / CURSOR_RADIUS);
          const easedProximity = proximity * proximity; // ease-in-quad for smoother falloff

          // Subtle global pulse — each dot slightly offset by position
          const pulse = Math.sin(time + (row + col) * 0.3) * 0.5 + 0.5; // 0..1

          // Blend base + proximity + pulse
          const alpha = BASE_ALPHA + easedProximity * (MAX_ALPHA - BASE_ALPHA) + pulse * 0.04;
          const radius = DOT_BASE_RADIUS + easedProximity * (DOT_MAX_RADIUS - DOT_BASE_RADIUS) + pulse * 0.3;

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);

          if (easedProximity > 0.01) {
            // Near cursor: brighter white-ish dots
            ctx.fillStyle = `rgba(212, 212, 216, ${Math.min(alpha, 1)})`;
          } else {
            // Far dots: zinc-600 ish
            ctx.fillStyle = `rgba(113, 113, 122, ${Math.min(alpha, 1)})`;
          }

          ctx.fill();
        }
      }

      // ── Vignette overlay ──
      const vignetteGrad = ctx.createRadialGradient(
        w / 2, h / 2, w * 0.25,
        w / 2, h / 2, w * 0.75
      );
      vignetteGrad.addColorStop(0, "rgba(12, 12, 14, 0)");
      vignetteGrad.addColorStop(1, "rgba(12, 12, 14, 0.6)");
      ctx.fillStyle = vignetteGrad;
      ctx.fillRect(0, 0, w, h);

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0"
      style={{
        width: "100vw",
        height: "100vh",
        pointerEvents: "none",
      }}
    />
  );
}
