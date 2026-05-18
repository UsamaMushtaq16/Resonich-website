import { useEffect, useRef, useState, lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles, Zap, Globe, Rocket, Code, Braces, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PopupModal } from "react-calendly";

const ThreeScene = lazy(() => import("@/components/ThreeScene"));

const stats = [
  { value: "500+", label: "Projects Delivered", icon: Rocket },
  { value: "3–4", label: "Week MVP Delivery", icon: Zap },
  { value: "8+", label: "Years Experience", icon: Globe },
  { value: "24/7", label: "Support", icon: Cpu },
];

const floatingBadges = [
  {
    text: "AI-Powered", delay: 0,
    from: { left: "110%", top: "-5%" },
    to: { left: "-20%", top: "105%" },
  },
  {
    text: "3-4 Week Delivery", delay: 0.3,
    from: { left: "-20%", top: "110%" },
    to: { left: "110%", top: "-10%" },
  },
  {
    text: "500+ Projects", delay: 0.6,
    from: { left: "110%", top: "50%" },
    to: { left: "-20%", top: "50%" },
  },
  {
    text: "24/7 Support", delay: 0.9,
    from: { left: "50%", top: "-10%" },
    to: { left: "50%", top: "110%" },
  },
];

function AnimatedCounter({ value, suffix }: { value: string; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const numValue = parseInt(value.replace(/[^0-9]/g, ""));
          if (isNaN(numValue)) return;
          const duration = 1500;
          const startTime = performance.now();
          const animate = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * numValue));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  const numeric = parseInt(value.replace(/[^0-9]/g, ""));
  const display = isNaN(numeric) ? value : `${count}`;
  return (
    <div ref={ref}>
      <span className="font-display text-3xl md:text-4xl font-bold text-[#1e1b2e] mb-1">
        {display}{suffix}
      </span>
    </div>
  );
}

export const HeroSection = () => {
  const [isCalendlyOpen, setIsCalendlyOpen] = useState(false);

  // ── Framed lines for heading ──
  const line1 = "We Build".split("");
  const line2 = ["AI", "SaaS", "MVPs"];
  const line3 = "& Automation Systems Fast".split(" ");

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.04, delayChildren: 0.3 },
    },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 1.2 + i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    }),
  };

  return (
    <section className="relative min-h-screen w-full flex items-center overflow-hidden bg-gradient-to-b from-[#f8f4ff] via-white to-[#f5f0fa]">
      {/* Three.js Background */}
      <div className="absolute inset-0 z-0 opacity-30">
        <Suspense fallback={null}>
          <ThreeScene />
        </Suspense>
      </div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-white/80 via-white/50 to-transparent" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-[#f0eff7] via-transparent to-transparent" />

      {/* Decorative gradient orbs */}
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.08, 0.12, 0.08] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-[10%] w-[500px] h-[500px] rounded-full blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(75,43,142,0.12), transparent 70%)" }}
      />
      <motion.div
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.06, 0.1, 0.06] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/3 right-[5%] w-[400px] h-[400px] rounded-full blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(200,52,140,0.1), transparent 70%)" }}
      />

      {/* Floating badges — multi-directional */}
      {floatingBadges.map((badge) => (
        <motion.div
          key={badge.text}
          initial={{ opacity: 0, left: badge.from.left, top: badge.from.top }}
          animate={{
            opacity: 1,
            left: badge.to.left,
            top: badge.to.top,
          }}
          transition={{
            opacity: { delay: 2 + badge.delay, duration: 0.6 },
            left: {
              delay: 2.6 + badge.delay * 8,
              duration: 30,
              ease: "linear",
              repeat: Infinity,
            },
            top: {
              delay: 2.6 + badge.delay * 8,
              duration: 30,
              ease: "linear",
              repeat: Infinity,
            },
          }}
          className="absolute z-[2] hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/60 backdrop-blur-xl border border-[#e4e4f0] shadow-sm"
        >
          <Sparkles className="w-3 h-3 text-[#4B2B8E]" />
          <span className="text-[10px] font-semibold text-[#4B2B8E] tracking-wide">{badge.text}</span>
        </motion.div>
      ))}

      <div className="container-custom relative z-10 pt-28 pb-12 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* ─── LEFT COLUMN ─── */}
          <div className="lg:col-span-7">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-xl border border-[#e4e4f0] rounded-full px-4 py-2 mb-8 shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4B2B8E] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#4B2B8E]" />
              </span>
              <span className="text-[#4B2B8E] text-xs font-semibold tracking-widest uppercase">
                Resonich AI Solutions
              </span>
            </motion.div>

            {/* ── HEADING ── */}

            {/* Line 1: "We Build" — character by character */}
            <div className="overflow-hidden mb-1">
              <motion.h2
                initial="hidden"
                animate="visible"
                variants={containerVariants}
                className="font-display text-2xl md:text-3xl font-medium text-[#8b86a0] tracking-wide"
              >
                {line1.map((char, i) => (
                  <motion.span
                    key={i}
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
                    }}
                    className="inline-block"
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </motion.h2>
            </div>

            {/* Line 2: "AI SaaS MVPs" — dramatic scale-up */}
            <div className="overflow-visible mb-2">
              <motion.h1
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.6 } },
                }}
                className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-8xl 2xl:text-9xl font-black leading-[0.95] tracking-tighter"
              >
                {line2.map((word) => (
                  <motion.span
                    key={word}
                    variants={{
                      hidden: { opacity: 0, scale: 0.6, y: 40, rotateX: -20 },
                      visible: {
                        opacity: 1,
                        scale: 1,
                        y: 0,
                        rotateX: 0,
                        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
                      },
                    }}
                    className="inline-block mr-4 md:mr-6 last:mr-0"
                  >
                    <motion.span
                      animate={{
                        backgroundPosition: ["0% 50%", "200% 50%", "0% 50%"],
                      }}
                      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                      className="bg-clip-text text-transparent bg-gradient-to-r from-[#4B2B8E] via-[#C8348C] via-[#4B2B8E] to-[#4B2B8E] bg-[length:300%_auto] pr-0.5"
                      style={{
                        textShadow: "0 0 40px rgba(75,43,142,0.15), 0 0 80px rgba(200,52,140,0.08)",
                      }}
                    >
                      {word}
                    </motion.span>
                  </motion.span>
                ))}
              </motion.h1>
            </div>

            {/* Animated gradient underline */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="h-[3px] rounded-full origin-left mb-4"
              style={{
                width: "40%",
                background: "linear-gradient(90deg, #4B2B8E, #C8348C, #4B2B8E)",
                opacity: 0.4,
              }}
            />

            {/* Line 3: "& Automation Systems Fast" — word stagger */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.06, delayChildren: 1.2 } },
              }}
              className="mb-6"
            >
              <h2 className="font-display text-xl md:text-2xl lg:text-3xl font-semibold text-[#1e1b2e] leading-tight">
                {line3.map((word, i) => {
                  const isKeywords = word === "Automation" || word === "Systems";
                  return (
                    <motion.span
                      key={i}
                      variants={{
                        hidden: { opacity: 0, y: 15, x: -10 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          x: 0,
                          transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
                        },
                      }}
                      className="inline-block mr-2"
                    >
                      {isKeywords ? (
                        <motion.span
                          animate={{
                            backgroundPosition: ["0% 50%", "200% 50%", "0% 50%"],
                          }}
                          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                          className="bg-clip-text text-transparent bg-gradient-to-r from-[#4B2B8E] via-[#C8348C] to-[#4B2B8E] bg-[length:200%_auto]"
                        >
                          {word}
                        </motion.span>
                      ) : (
                        <span>{word}</span>
                      )}
                    </motion.span>
                  );
                })}
              </h2>
            </motion.div>

            {/* Subheadline */}
            <motion.p
              custom={1}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="text-base md:text-lg text-[#6b6680] max-w-xl mb-4 leading-relaxed"
            >
              Launch AI-powered SaaS products, internal tools, and business automations in weeks — not months.
            </motion.p>
            <motion.p
              custom={2}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="text-base md:text-lg text-[#6b6680] max-w-xl mb-10 leading-relaxed"
            >
              We help founders and businesses validate ideas faster, automate operations, and ship scalable AI solutions without hiring an expensive in-house team.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              custom={3}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-4 mb-14"
            >
              <Button
                size="xl"
                className="group relative overflow-hidden border-0 bg-gradient-to-r from-[#4B2B8E] to-[#4B2B8E] text-white font-semibold px-8 py-6 rounded-xl shadow-lg shadow-[#4B2B8E]/20 hover:shadow-[#4B2B8E]/40 hover:scale-[1.02] transition-all duration-300"
                onClick={(e) => { e.preventDefault(); setIsCalendlyOpen(true); }}
              >
                <span className="relative flex items-center gap-2">
                  Book a Free Strategy Call
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Button>
              <Button
                size="xl"
                variant="outline"
                className="group border-[#d4d4e8] bg-white/60 text-[#1e1b2e] hover:bg-white hover:border-[#4B2B8E]/30 px-8 py-6 rounded-xl backdrop-blur-sm transition-all duration-300"
                asChild
              >
                <a href="#how-it-works">
                  <Play className="w-4 h-4" />
                  See Our Process
                </a>
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              custom={4}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="grid grid-cols-2 md:grid-cols-4 gap-5"
            >
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="group">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-8 h-8 rounded-lg bg-[#4B2B8E]/5 flex items-center justify-center group-hover:bg-[#4B2B8E]/10 transition-colors duration-300">
                        <Icon className="w-4 h-4 text-[#4B2B8E]" />
                      </div>
                    </div>
                    <div className="font-display text-2xl md:text-3xl font-bold text-[#1e1b2e]">
                      <AnimatedCounter value={stat.value} suffix={stat.label === "Week MVP Delivery" ? " Weeks" : ""} />
                    </div>
                    <div className="text-[#8b86a0] text-xs md:text-sm mt-0.5">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </motion.div>
            <motion.p
              custom={5}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="text-[#8b86a0] text-sm mt-6"
            >
              Trusted by startups, founders, and growing businesses worldwide.
            </motion.p>
          </div>

          {/* ─── RIGHT COLUMN — Profile Card ─── */}
          <div className="lg:col-span-5 hidden lg:flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 1.6, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              {/* Orbiting decorative rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] rounded-full border border-[#4B2B8E]/10 pointer-events-none"
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#4B2B8E]/30" />
              </motion.div>
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full border border-[#C8348C]/10 pointer-events-none"
              >
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#C8348C]/30" />
              </motion.div>

              {/* Animated glow ring */}
              <motion.div
                animate={{ scale: [1, 1.06, 1], opacity: [0.15, 0.3, 0.15] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -inset-4 rounded-[32px] bg-gradient-to-r from-[#4B2B8E]/20 via-[#C8348C]/10 to-[#4B2B8E]/20 blur-xl"
              />

              {/* Glass card */}
              <div
                className="relative w-[300px] p-[1px] rounded-[28px]"
                style={{
                  background: "linear-gradient(135deg, rgba(75,43,142,0.3), rgba(200,52,140,0.15), rgba(75,43,142,0.3))",
                }}
              >
                <div className="rounded-[27px] bg-white/80 backdrop-blur-2xl p-6 border border-white/60 overflow-hidden shadow-lg">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1/2 bg-gradient-to-b from-[#4B2B8E]/8 to-transparent blur-2xl pointer-events-none" />

                  <div className="relative space-y-5">
                    {/* Avatar with decorative tech rings */}
                    <div className="flex justify-center">
                      <div className="relative">
                        {/* Outer decorative ring */}
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                          className="absolute -inset-3 rounded-full border border-dashed border-[#4B2B8E]/20"
                        />
                        <div className="w-24 h-24 rounded-full overflow-hidden ring-2 ring-[#4B2B8E]/20 ring-offset-2 ring-offset-white">
                          <img
                            src="/CEO.jpeg"
                            alt="Founder"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-gradient-to-r from-[#4B2B8E] to-[#C8348C] border-2 border-white flex items-center justify-center shadow-sm">
                          <span className="text-[8px] text-white font-bold">AI</span>
                        </div>
                      </div>
                    </div>

                    {/* Info */}
                    <div className="text-center">
                      <h3 className="font-display font-bold text-lg text-[#1e1b2e]">
                        Muhammad Rizwan
                      </h3>
                      <p className="text-[#6b6680] text-sm">
                        Founder & Automation Solutions Lead
                      </p>
                    </div>

                    {/* Code-like decorative line */}
                    <div className="flex items-center gap-2 text-[10px] font-mono text-[#8b86a0] justify-center">
                      <span className="text-[#4B2B8E]">~</span>
                      <span>$</span>
                      <span className="text-[#C8348C]">build</span>
                      <span>--mvp</span>
                      <span>--fast</span>
                    </div>

                    <div className="h-px bg-gradient-to-r from-transparent via-[#d4d4e8] to-transparent" />

                    {/* Stats mini */}
                    <div className="grid grid-cols-2 gap-3 text-center">
                      <div className="p-2 rounded-xl bg-[#4B2B8E]/3 border border-[#4B2B8E]/5">
                        <div className="font-display text-lg font-bold text-[#1e1b2e]">50+</div>
                        <div className="text-[#8b86a0] text-xs">Team</div>
                      </div>
                      <div className="p-2 rounded-xl bg-[#4B2B8E]/3 border border-[#4B2B8E]/5">
                        <div className="font-display text-lg font-bold text-[#1e1b2e]">8+</div>
                        <div className="text-[#8b86a0] text-xs">Years</div>
                      </div>
                      <div className="p-2 rounded-xl bg-[#4B2B8E]/3 border border-[#4B2B8E]/5">
                        <div className="font-display text-lg font-bold text-[#1e1b2e]">500+</div>
                        <div className="text-[#8b86a0] text-xs">Projects</div>
                      </div>
                      <div className="p-2 rounded-xl bg-[#4B2B8E]/3 border border-[#4B2B8E]/5">
                        <div className="font-display text-lg font-bold text-[#1e1b2e]">24/7</div>
                        <div className="text-[#8b86a0] text-xs">Support</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating decorative code brackets */}
              <motion.div
                animate={{ y: [-6, 6, -6], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-3 -left-3 text-lg font-mono text-[#4B2B8E]/40 pointer-events-none"
              >
                {"{"}
              </motion.div>
              <motion.div
                animate={{ y: [6, -6, 6], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-3 -right-3 text-lg font-mono text-[#C8348C]/40 pointer-events-none"
              >
                {"}"}
              </motion.div>
            </motion.div>
          </div>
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
