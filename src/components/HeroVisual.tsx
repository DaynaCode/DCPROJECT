/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

export default function HeroVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      // Normalize mouse coordinates between -1 and 1
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      setMouse({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);

    // Set up particles
    interface Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;
      baseOpacity: number;
    }

    const particles: Particle[] = [];
    const particleCount = 40;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2.5 + 0.5,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3,
        color: i % 2 === 0 ? 'rgba(0, 0, 0, 0.15)' : 'rgba(0, 0, 0, 0.08)',
        baseOpacity: Math.random() * 0.5 + 0.3,
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw interactive connections
      particles.forEach((p, idx) => {
        // Move particles
        p.x += p.speedX;
        p.y += p.speedY;

        // Mouse influence
        const mouseFactorX = mouse.x * 20;
        const mouseFactorY = mouse.y * 20;
        
        const renderX = p.x + mouseFactorX * (p.size * 0.2);
        const renderY = p.y + mouseFactorY * (p.size * 0.2);

        // Boundary checks
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Draw particle
        ctx.beginPath();
        ctx.arc(renderX, renderY, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        // Draw light connecting lines for close particles
        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const r2X = p2.x + mouseFactorX * (p2.size * 0.2);
          const r2Y = p2.y + mouseFactorY * (p2.size * 0.2);

          const dist = Math.hypot(renderX - r2X, renderY - r2Y);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(renderX, renderY);
            ctx.lineTo(r2X, r2Y);
            ctx.strokeStyle = `rgba(0, 0, 0, ${0.03 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [mouse]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full overflow-hidden flex items-center justify-center bg-brand-light"
    >
      {/* Visual background image with Ken Burns animation and subtle 3D tilt */}
      <motion.div
        animate={{
          x: mouse.x * -15,
          y: mouse.y * -15,
          scale: 1.05,
        }}
        transition={{
          type: 'spring',
          stiffness: 45,
          damping: 20,
        }}
        className="absolute inset-0 w-full h-full"
      >
        <img
          src="/src/assets/images/hero_abstract_1783939865625.jpg"
          alt="Luxury Abstract Chrome Studio Artwork"
          className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-[3000ms] opacity-85"
          referrerPolicy="no-referrer"
        />
        {/* Soft shadow gradients to anchor typography */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-transparent to-brand-bg/20 opacity-90 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-bg/40 via-transparent to-brand-bg/40 pointer-events-none" />
      </motion.div>

      {/* Floating abstract creative graphic overlay */}
      <div className="absolute inset-0 z-10 mix-blend-difference pointer-events-none">
        <canvas ref={canvasRef} className="w-full h-full opacity-60" />
      </div>

      {/* Modern floating coordinate indicator to reinforce technical editorial precision */}
      <div className="absolute bottom-10 right-10 hidden md:block z-10 text-right pointer-events-none">
        <p className="font-mono text-[9px] tracking-widest text-black/40 uppercase">System Interaction Coordinates</p>
        <p className="font-mono text-xs font-medium text-black/60">
          X: {mouse.x.toFixed(4)} / Y: {mouse.y.toFixed(4)}
        </p>
      </div>
    </div>
  );
}
