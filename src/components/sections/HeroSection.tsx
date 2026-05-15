import { motion } from "framer-motion";
import { ArrowRight, Play, Settings, Cog } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PopupModal } from "react-calendly";
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: "500+", label: "Projects Delivered" },
  { value: "100%", label: "Client Satisfaction" },
  { value: "8+", label: "Years Experience" },
  { value: "24/7", label: "Support" },
];

const lineVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 1.8 + i * 0.12,
      duration: 0.6,
      ease: "easeOut" as const,
    },
  }),
};

/* ── Animated network nodes canvas ── */
interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  pulse: number;
}

function NetworkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const dpr = window.devicePixelRatio || 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    const NODE_COUNT = 40;
    const CONNECT_DIST = 140;
    const nodes: Node[] = Array.from({ length: NODE_COUNT }, () => ({
      x: (Math.random() * canvas.width) / dpr,
      y: (Math.random() * canvas.height) / dpr,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 2.5 + 1.5,
      pulse: Math.random() * Math.PI * 2,
    }));

    const draw = (t: number) => {
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      ctx.clearRect(0, 0, w, h);

      // Update positions
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        n.pulse += 0.012;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      }

      // Draw connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECT_DIST) {
            const alpha = (1 - dist / CONNECT_DIST) * 0.15;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `hsla(230, 80%, 56%, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (const n of nodes) {
        const glow = Math.sin(n.pulse) * 0.3 + 0.7;
        const r = n.r * glow;

        // Outer glow
        const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, r * 4);
        grad.addColorStop(0, `hsla(230, 80%, 56%, ${0.15 * glow})`);
        grad.addColorStop(1, "transparent");
        ctx.beginPath();
        ctx.arc(n.x, n.y, r * 4, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        // Core
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(230, 80%, 56%, ${0.5 * glow})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ opacity: 0.7 }}
    />
  );
}

export const HeroSection = () => {
  const [isCalendlyOpen, setIsCalendlyOpen] = useState(false);

  return (
    <section className="relative min-h-screen w-full flex items-center overflow-hidden bg-background">
      {/* Background Video */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto -translate-x-1/2 -translate-y-1/2 object-cover scale-105"
        >
          <source src="/bg video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-background/60" />
      </div>
    

      {/* Soft gradient overlay */}
      <div
        className="absolute inset-0 mix-blend-multiply dark:mix-blend-color opacity-60"
        style={{ background: "var(--gradient-hero)" }}
      />

      <div className="container-custom relative z-10 pt-28 pb-12">
        <div className="max-w-4xl">
          {/* Badge */}
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={lineVariants}
            className="inline-flex items-center gap-2.5 bg-white/40 backdrop-blur-xl border border-white/60 rounded-full px-5 py-2.5 mb-8 shadow-sm"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-slate-900 animate-pulse" />
            <span className="text-slate-900 text-sm font-bold tracking-widest uppercase">
              Trusted by 500+ Growing Companies
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={lineVariants}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-black leading-[1.02] mb-2 tracking-tighter"
          >
            <motion.span
              animate={{ backgroundPosition: ["0% 50%", "200% 50%"] }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-brand-cyan to-slate-900"
              style={{ backgroundSize: "200% auto" }}
            >
              We Build AI Systems
            </motion.span>
          </motion.h1>
          <motion.h1
            custom={2}
            initial="hidden"
            animate="visible"
            variants={lineVariants}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-black leading-[1.02] mb-10 tracking-tighter"
          >
            <motion.span
              animate={{ backgroundPosition: ["200% 50%", "0% 50%"] }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="text-transparent bg-clip-text bg-gradient-to-r from-brand-navy via-brand-purple to-brand-navy"
              style={{ backgroundSize: "200% auto" }}
            >
              That Run Your Business
            </motion.span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            custom={3}
            initial="hidden"
            animate="visible"
            variants={lineVariants}
            className="text-base md:text-lg text-foreground max-w-2xl mb-12 leading-relaxed font-medium tracking-wide drop-shadow-sm"
          >
            Custom AI agents, workflow automation, and intelligent systems that
            eliminate manual work — so you can focus on scaling.
          </motion.p>

          {/* CTAs */}
          <motion.div
            custom={4}
            initial="hidden"
            animate="visible"
            variants={lineVariants}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <Button variant="glow" size="xl" className="group" onClick={(e) => { e.preventDefault(); setIsCalendlyOpen(true); }}>
                Book a Free Strategy Call
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="heroOutline" size="xl" className="group" asChild>
              <a href="#how-it-works">
                <Play className="w-5 h-5" />
                See How It Works
              </a>
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            custom={5}
            initial="hidden"
            animate="visible"
            variants={lineVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-3xl md:text-4xl font-bold text-black mb-1">
                  {stat.value}
                </div>
                <div className="text-black text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
      <PopupModal 
        url="https://calendly.com/rizwansajid2918/discovery-call" 
        onModalClose={() => setIsCalendlyOpen(false)} 
        open={isCalendlyOpen} 
        rootElement={document.getElementById("root") as HTMLElement} 
      />
    </section>
  );
};
