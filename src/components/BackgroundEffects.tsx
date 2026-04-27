import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const g = canvas.getContext("2d");
    if (!g) return;
    const ctx = g;
    const el = canvas;

    let raf = 0;
    let w = 0;
    let h = 0;
    const count = 42;
    const dots = Array.from({ length: count }, () => ({
      x: 0,
      y: 0,
      r: 0.5 + Math.random() * 1.2,
      vx: (Math.random() - 0.5) * 0.12,
      vy: (Math.random() - 0.5) * 0.12,
      a: 0.08 + Math.random() * 0.1,
    }));

    function resize() {
      w = el.clientWidth;
      h = el.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      el.width = Math.floor(w * dpr);
      el.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots.forEach((d) => {
        d.x = Math.random() * w;
        d.y = Math.random() * h;
      });
    }

    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0) d.x = w;
        if (d.x > w) d.x = 0;
        if (d.y < 0) d.y = h;
        if (d.y > h) d.y = 0;
        ctx.beginPath();
        ctx.fillStyle = `rgba(200, 210, 255, ${d.a})`;
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
      aria-hidden
    />
  );
}

export function BackgroundEffects() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-transparent to-slate-950/40" />
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(120, 140, 200, 0.35) 1px, transparent 1px),
            linear-gradient(90deg, rgba(120, 140, 200, 0.25) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(180,190,255,0.4) 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }}
      />

      <motion.div
        className="absolute -left-1/4 -top-1/4 h-[50vmin] w-[50vmin] rounded-full bg-cyan-500/15 blur-3xl"
        style={{ willChange: "transform" }}
        animate={{ x: [0, 40, -20, 0], y: [0, -30, 20, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="animation-delay-2000 absolute -right-1/4 top-1/3 h-[45vmin] w-[45vmin] rounded-full bg-violet-600/12 blur-3xl"
        style={{ willChange: "transform" }}
        animate={{ x: [0, -50, 30, 0], y: [0, 25, -15, 0] }}
        transition={{ duration: 35, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 left-1/3 h-[40vmin] w-[55vmin] rounded-full bg-fuchsia-500/10 blur-3xl"
        style={{ willChange: "transform" }}
        animate={{ x: [0, 25, -35, 0], y: [0, -20, 15, 0] }}
        transition={{ duration: 42, repeat: Infinity, ease: "easeInOut" }}
      />
      <ParticleField />
    </div>
  );
}
