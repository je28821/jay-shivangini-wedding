import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  color: string;
  type: 'petal' | 'sparkle' | 'orb';
  oscillationAngle: number;
  oscillationSpeed: number;
}

interface FloatingPetalsProps {
  excited?: boolean;
}

export const FloatingPetals: React.FC<FloatingPetalsProps> = ({ excited = false }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const excitedRef = useRef(excited);

  useEffect(() => {
    excitedRef.current = excited;
  }, [excited]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const petalColors = [
      'rgba(247, 214, 208, 0.65)', // soft rose blush
      'rgba(243, 229, 200, 0.72)', // champagne cream
      'rgba(196, 89, 114, 0.28)',  // muted royal maroon rose
      'rgba(251, 235, 210, 0.62)', // warm ivory petal
      'rgba(212, 175, 55, 0.5)',   // champagne gold
    ];

    const isSmallScreen = width < 640;
    const COUNT = isSmallScreen ? 26 : Math.min(46, Math.floor(width / 28));
    const particles: Particle[] = [];

    for (let i = 0; i < COUNT; i++) {
      const rand = Math.random();
      const type: Particle['type'] =
        rand > 0.62 ? 'orb' : rand > 0.42 ? 'sparkle' : 'petal';

      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: type === 'orb' ? Math.random() * 2.8 + 1.4 : Math.random() * 8.5 + 5,
        speedX: Math.random() * 0.6 - 0.3,
        speedY: type === 'orb' ? -(Math.random() * 0.45 + 0.18) : Math.random() * 0.75 + 0.3,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 1.2,
        opacity: Math.random() * 0.5 + 0.28,
        color: petalColors[Math.floor(Math.random() * petalColors.length)],
        type,
        oscillationAngle: Math.random() * Math.PI * 2,
        oscillationSpeed: Math.random() * 0.018 + 0.008,
      });
    }

    const drawParticle = (p: Particle, boost: number) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.globalAlpha = Math.min(1, p.opacity * (boost > 1 ? 1.25 : 1));

      if (p.type === 'orb') {
        const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 2.4);
        grad.addColorStop(0, 'rgba(223, 190, 118, 0.95)');
        grad.addColorStop(0.5, 'rgba(212, 175, 55, 0.4)');
        grad.addColorStop(1, 'rgba(212, 175, 55, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 2.4, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.type === 'sparkle') {
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = 'rgba(212, 175, 55, 0.78)';
        ctx.beginPath();
        const r = p.size * 0.55;
        for (let i = 0; i < 4; i++) {
          ctx.rotate(Math.PI / 2);
          ctx.lineTo(r, 0);
          ctx.lineTo(r * 0.22, r * 0.22);
        }
        ctx.fill();
      } else {
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(p.size / 2, -p.size / 2, p.size, 0, 0, p.size * 1.35);
        ctx.bezierCurveTo(-p.size, 0, -p.size / 2, -p.size / 2, 0, 0);
        ctx.fill();
      }

      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const boost = excitedRef.current ? 2.15 : 1;

      particles.forEach((p) => {
        p.oscillationAngle += p.oscillationSpeed * boost;
        p.x += (p.speedX + Math.sin(p.oscillationAngle) * 0.45) * boost;
        p.y += p.speedY * boost;
        p.rotation += p.rotationSpeed * boost;

        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        } else if (p.y < -20) {
          p.y = height + 20;
          p.x = Math.random() * width;
        }

        if (p.x > width + 20) p.x = -20;
        if (p.x < -20) p.x = width + 20;

        drawParticle(p, boost);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
      aria-hidden="true"
    />
  );
};
