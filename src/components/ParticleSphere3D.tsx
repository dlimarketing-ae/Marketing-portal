import React, { useEffect, useRef } from "react";

interface ParticleSphere3DProps {
  mode?: "sphere" | "vortex" | "pulsar"; // Kept for backwards compatibility
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  phase: number;
  speed: number;
}

export default function ParticleSphere3D({ mode = "sphere" }: ParticleSphere3DProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initParticles();
    };
    window.addEventListener("resize", handleResize);

    // Mouse coordinates (tracked globally across window)
    let mouseX = -1000;
    let mouseY = -1000;
    let targetMouseX = -1000;
    let targetMouseY = -1000;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = e.clientX;
      targetMouseY = e.clientY;
    };

    const handleMouseLeave = () => {
      targetMouseX = -1000;
      targetMouseY = -1000;
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    // Initialize 90 star dust particles
    let particles: Particle[] = [];
    const colors = [
      "rgba(147, 51, 234, ",  // purple
      "rgba(192, 38, 211, ",  // fuchsia
      "rgba(124, 58, 237, ",  // violet
      "rgba(79, 70, 229, ",   // indigo
    ];

    const initParticles = () => {
      particles = [];
      const count = Math.min(100, Math.floor((width * height) / 15000));
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          radius: Math.random() * 2 + 0.8,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: Math.random() * 0.5 + 0.2,
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.02 + 0.005,
        });
      }
    };

    initParticles();

    // Flowing gradient bubble definition
    const bubbles = [
      {
        rx: 0.15,
        ry: 0.25,
        speedX: 0.0006,
        speedY: 0.0009,
        radius: 0.4,
        color: "rgba(124, 58, 237, 0.08)" // Soft violet
      },
      {
        rx: 0.75,
        ry: 0.3,
        speedX: 0.0004,
        speedY: 0.0007,
        radius: 0.45,
        color: "rgba(219, 39, 119, 0.06)" // Soft pink/fuchsia
      },
      {
        rx: 0.45,
        ry: 0.75,
        speedX: 0.0008,
        speedY: 0.0005,
        radius: 0.38,
        color: "rgba(79, 70, 229, 0.07)" // Soft indigo
      }
    ];

    let time = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      time += 1;

      // 1. Draw moving nebulous background orbs (continuous background motion)
      bubbles.forEach((bubble) => {
        const cx = width * (0.5 + 0.3 * Math.sin(time * bubble.speedX + bubble.rx * Math.PI * 2));
        const cy = height * (0.5 + 0.3 * Math.cos(time * bubble.speedY + bubble.ry * Math.PI * 2));
        const r = Math.min(width, height) * bubble.radius;

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        grad.addColorStop(0, bubble.color);
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      });

      // Lerp mouse spotlight position
      if (targetMouseX > -500 && targetMouseY > -500) {
        if (mouseX === -1000) {
          mouseX = targetMouseX;
          mouseY = targetMouseY;
        } else {
          mouseX += (targetMouseX - mouseX) * 0.1;
          mouseY += (targetMouseY - mouseY) * 0.1;
        }

        // Draw interactive mouse tracking flare
        const flareRadius = Math.min(width, height) * 0.35;
        const flareGrad = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, flareRadius);
        flareGrad.addColorStop(0, "rgba(147, 51, 234, 0.12)");
        flareGrad.addColorStop(0.5, "rgba(79, 70, 229, 0.05)");
        flareGrad.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctx.fillStyle = flareGrad;
        ctx.fillRect(0, 0, width, height);
      } else {
        mouseX = -1000;
        mouseY = -1000;
      }

      // 2. Draw drifting interactive particles
      particles.forEach((p) => {
        p.phase += p.speed;
        // Float movement
        p.x += p.vx + Math.sin(p.phase) * 0.05;
        p.y += p.vy + Math.cos(p.phase) * 0.05;

        // Interactive mouse gravity push/pull
        if (mouseX > -500) {
          const dx = p.x - mouseX;
          const dy = p.y - mouseY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 220) {
            const force = (220 - dist) / 220;
            // Sway slightly away from the mouse
            p.x += (dx / dist) * force * 1.5;
            p.y += (dy / dist) * force * 1.5;
          }
        }

        // Wrap boundaries
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Render particle with pulsing twinkle alpha
        const twinkle = p.alpha * (0.6 + 0.4 * Math.sin(p.phase * 2));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${twinkle})`;
        ctx.shadowBlur = p.radius * 2;
        ctx.shadowColor = "rgba(147, 51, 234, 0.5)";
        ctx.fill();
        ctx.shadowBlur = 0; // reset
      });

      // 3. Connect close particles with subtle cyber lines if within range
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const p1 = particles[i];
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 85) {
            const alpha = (1 - dist / 85) * 0.06;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(168, 85, 247, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none select-none z-0"
    />
  );
}
