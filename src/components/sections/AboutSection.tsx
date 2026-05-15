import { useState } from "react";
import { motion } from "framer-motion";
import { Users, Award, Clock, Target, ChevronLeft, ChevronRight } from "lucide-react";

const highlights = [
  { icon: Users, value: "50+", label: "Team Members" },
  { icon: Award, value: "8+", label: "Years" },
  { icon: Clock, value: "24/7", label: "Support" },
  { icon: Target, value: "500+", label: "Projects" },
];

const teamMembers = [
  {
    name: "Muhammad Rizwan",
    role: "Founder & Automation Solutions Lead",
    image: "/CEO.jpeg",
  },
  {
    name: "Usama Mushtaq",
    role: "Co-founder & Sr. Automation Solutions Lead",
    image: "/CoFounder.png",
  },
  {
    name: "Ali",
    role: "AI Automation Engineer",
    image: "/AIE.png",
  },
];

export const AboutSection = () => {
  const [centerIndex, setCenterIndex] = useState(0);

  const leftIndex = (centerIndex + teamMembers.length - 1) % teamMembers.length;
  const rightIndex = (centerIndex + 1) % teamMembers.length;

  const goPrev = () => setCenterIndex((prev) => (prev + teamMembers.length - 1) % teamMembers.length);
  const goNext = () => setCenterIndex((prev) => (prev + 1) % teamMembers.length);

  return (
    <section id="about" className="section-padding relative overflow-hidden bg-secondary/30">
      <div className="container-custom relative z-10">

        {/* ── Existing About Content ── */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-accent font-semibold text-sm tracking-widest uppercase mb-4">
              About Resonich
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Where AI Meets{" "}
              <span className="gradient-text">Human Expertise</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Founded in 2015, Resonich emerged from a simple belief: automation should empower,
                not replace, human potential. After years of witnessing businesses struggle with
                fragmented tools and manual processes, we built a company to bridge the gap between
                cutting-edge AI and practical business needs.
              </p>
              <p>
                Today, we're a team of 50+ AI specialists, integration experts, and dedicated
                support professionals who share one mission — making sophisticated automation
                accessible to businesses of all sizes.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-5"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="soft-card-hover p-6 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/8 flex items-center justify-center mb-4 mx-auto">
                  <item.icon className="w-6 h-6 text-accent" />
                </div>
                <div className="font-display text-3xl font-bold text-foreground mb-1">
                  {item.value}
                </div>
                <div className="text-muted-foreground text-sm">{item.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* ── Team Carousel ── */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-28"
        >
          {/* Section label */}
          <div className="text-center mb-14">
            <span className="inline-block text-accent font-semibold text-sm tracking-widest uppercase mb-3">
              Meet The Team
            </span>
            <h3 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              The Minds Behind{" "}
              <span className="gradient-text">Resonich</span>
            </h3>
          </div>

          {/* Cards stage */}
          <div className="relative flex items-end justify-center" style={{ minHeight: 500 }}>

            {/* Left arrow */}
            <button
              onClick={goPrev}
              className="absolute left-0 z-20 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-border/60 bg-card/80 backdrop-blur flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent/40 hover:bg-accent/5 transition-all duration-200 shadow-sm"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Right arrow */}
            <button
              onClick={goNext}
              className="absolute right-0 z-20 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-border/60 bg-card/80 backdrop-blur flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent/40 hover:bg-accent/5 transition-all duration-200 shadow-sm"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Side-left card */}
            <motion.div
              key={`left-${leftIndex}`}
              layout
              animate={{ scale: 0.91, opacity: 0.78, y: 18, filter: "brightness(0.82)" }}
              whileHover={{ scale: 0.96, opacity: 0.92, filter: "brightness(0.95)" }}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              className="absolute cursor-pointer select-none"
              style={{ left: "calc(50% - 390px)", width: 255, zIndex: 5 }}
              onClick={goPrev}
            >
              <PortraitCard member={teamMembers[leftIndex]} isSide />
            </motion.div>

            {/* Center card */}
            <motion.div
              key={`center-${centerIndex}`}
              layout
              animate={{ scale: 1, opacity: 1, y: 0, filter: "brightness(1)" }}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              className="relative select-none"
              style={{ width: 280, zIndex: 10 }}
            >
              <PortraitCard member={teamMembers[centerIndex]} isSide={false} />
            </motion.div>

            {/* Side-right card */}
            <motion.div
              key={`right-${rightIndex}`}
              layout
              animate={{ scale: 0.91, opacity: 0.78, y: 18, filter: "brightness(0.82)" }}
              whileHover={{ scale: 0.96, opacity: 0.92, filter: "brightness(0.95)" }}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              className="absolute cursor-pointer select-none"
              style={{ right: "calc(50% - 390px)", width: 255, zIndex: 5 }}
              onClick={goNext}
            >
              <PortraitCard member={teamMembers[rightIndex]} isSide />
            </motion.div>
          </div>

          {/* Dots */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {teamMembers.map((_, i) => (
              <button
                key={i}
                onClick={() => setCenterIndex(i)}
                className="transition-all duration-300 rounded-full"
                style={{
                  width: i === centerIndex ? 28 : 10,
                  height: 10,
                  background:
                    i === centerIndex
                      ? "linear-gradient(90deg, hsl(230 80% 56%), hsl(260 65% 58%))"
                      : "hsl(var(--border))",
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

/* ── Portrait Card ── */
function PortraitCard({
  member,
  isSide,
}: {
  member: (typeof teamMembers)[0];
  isSide: boolean;
}) {
  const height = isSide ? 430 : 440;
  return (
    <div
      className="relative overflow-hidden"
      style={{
        height,
        borderRadius: 24,
        boxShadow: isSide
          ? "0 4px 20px hsl(0 0% 0% / 0.12)"
          : "0 12px 48px hsl(230 80% 56% / 0.22), 0 4px 16px hsl(0 0% 0% / 0.1)",
        border: isSide ? "none" : "1.5px solid hsl(230 80% 56% / 0.3)",
      }}
    >
      {/* Photo */}
      <img
        src={member.image}
        alt={member.name}
        className="absolute inset-0 w-full h-full object-cover object-top"
        draggable={false}
      />

      {/* Bottom gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, hsl(225 25% 8% / 0.92) 0%, hsl(225 25% 8% / 0.4) 45%, transparent 75%)",
        }}
      />

      {/* Accent top stripe */}
      <div
        className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl"
        style={{
          background: "linear-gradient(90deg, hsl(230 80% 56%), hsl(260 65% 58%))",
          opacity: isSide ? 0.5 : 1,
        }}
      />

      {/* Name + Role */}
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <div
          className="font-display font-bold leading-tight text-white"
          style={{ fontSize: isSide ? 18 : 22 }}
        >
          {member.name}
        </div>
        <div
          className="mt-1 font-medium"
          style={{
            fontSize: isSide ? 11 : 13,
            color: "hsl(230 80% 78%)",
            letterSpacing: "0.03em",
          }}
        >
          {member.role}
        </div>
      </div>
    </div>
  );
}
