"use client";

import { useEffect, useRef } from "react";

interface ParticlesProps {
  count?: number;
  color?: string;
}

export function Particles({ count = 20, color = "#7920ff" }: ParticlesProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const particles = Array.from({ length: count }, (_, i) => {
      const el = document.createElement("div");
      const size = Math.random() * 6 + 2;
      const x = Math.random() * 100;
      const delay = Math.random() * 0.5;
      const duration = Math.random() * 1 + 0.8;

      el.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        border-radius: 50%;
        left: ${x}%;
        bottom: 30%;
        box-shadow: 0 0 ${size * 2}px ${color};
        animation: particle ${duration}s ease-out ${delay}s forwards;
        pointer-events: none;
      `;
      container.appendChild(el);
      return el;
    });

    return () => {
      particles.forEach((p) => p.remove());
    };
  }, [count, color]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none"
    />
  );
}
