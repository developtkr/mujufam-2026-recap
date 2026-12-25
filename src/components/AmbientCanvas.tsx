import { useEffect, useRef } from 'react';

interface GryParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  text: string;
  size: number;
  color: string;
  alpha: number;
}

interface AmbientCanvasProps {
  gryTrigger: number;
}

const GRY_TEXTS = ['ㄱㄹㅇ', 'ㄱㄹㅇ', 'ㄱㄹㅇ', 'ㄱㄹ용', 'ㄱㄹ여', 'ㄲㄹㅇ', 'ㄱㄹ욧', 'ㄱㄹㅇ!'];
const GRY_COLORS = ['#FEE500', '#00E5FF', '#FF4D6D', '#00F5A0', '#A855F7', '#FB923C'];

export function AmbientCanvas({ gryTrigger }: AmbientCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const gryParticlesRef = useRef<GryParticle[]>([]);

  useEffect(() => {
    if (gryTrigger === 0) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const count = Math.min(48, Math.max(24, Math.floor(w / 28)));
    for (let i = 0; i < count; i++) {
      const fromTop = i % 2 === 0;
      gryParticlesRef.current.push({
        x: fromTop ? Math.random() * w : w * (0.2 + Math.random() * 0.6),
        y: fromTop ? -30 - Math.random() * 140 : h * 0.72,
        vx: (Math.random() - 0.5) * (fromTop ? 3.5 : 11),
        vy: fromTop ? 3 + Math.random() * 5 : -(10 + Math.random() * 10),
        rot: (Math.random() - 0.5) * 0.6,
        vrot: (Math.random() - 0.5) * 0.08,
        text: GRY_TEXTS[Math.floor(Math.random() * GRY_TEXTS.length)],
        size: 16 + Math.random() * 20,
        color: GRY_COLORS[Math.floor(Math.random() * GRY_COLORS.length)],
        alpha: 1,
      });
    }
  }, [gryTrigger]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const stars = Array.from({ length: 58 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.7 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
      phase: Math.random() * Math.PI * 2,
      color: ['#FEE500', '#00E5FF', '#FF4D6D', '#ffffff'][Math.floor(Math.random() * 4)],
    }));

    const orbs = [
      { x: 0.15, y: 0.2, r: 340, color: 'rgba(254, 229, 0, 0.065)', speed: 0.0004, phase: 0 },
      { x: 0.84, y: 0.28, r: 380, color: 'rgba(0, 229, 255, 0.06)', speed: 0.00035, phase: 2 },
      { x: 0.5, y: 0.78, r: 420, color: 'rgba(255, 77, 109, 0.055)', speed: 0.0003, phase: 4 },
    ];

    let t = 0;
    const render = () => {
      t += 1;
      ctx.clearRect(0, 0, width, height);

      // Volumetric ambient orbs
      for (const orb of orbs) {
        const ox = (orb.x + Math.sin(t * orb.speed + orb.phase) * 0.08) * width;
        const oy = (orb.y + Math.cos(t * orb.speed * 1.2 + orb.phase) * 0.07) * height;
        const grad = ctx.createRadialGradient(ox, oy, 10, ox, oy, orb.r);
        grad.addColorStop(0, orb.color);
        grad.addColorStop(1, 'rgba(6, 7, 13, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(ox, oy, orb.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Drifting constellation stars
      for (const s of stars) {
        s.x += s.vx;
        s.y += s.vy;
        if (s.x < 0) s.x = width;
        if (s.x > width) s.x = 0;
        if (s.y < 0) s.y = height;
        if (s.y > height) s.y = 0;
        const twinkle = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * 0.02 + s.phase));
        ctx.globalAlpha = twinkle;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // ㄱㄹㅇ Rain / Cannon particles
      const activeGry = gryParticlesRef.current;
      if (activeGry.length > 0) {
        for (let i = activeGry.length - 1; i >= 0; i--) {
          const p = activeGry[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.24;
          p.rot += p.vrot;
          if (p.y > height + 60) {
            p.alpha -= 0.08;
          } else {
            p.alpha -= 0.0045;
          }
          if (p.alpha <= 0) {
            activeGry.splice(i, 1);
            continue;
          }
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha));
          ctx.font = `800 ${p.size}px "Pretendard Variable", sans-serif`;
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 14;
          ctx.fillText(p.text, 0, 0);
          ctx.restore();
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
    />
  );
}
