import { motion } from "framer-motion";
import { Zap, Layers, Target, Shield } from "lucide-react";

const differentiators = [
  {
    icon: Zap,
    title: "Faster Implementation",
    description: "Go live in weeks, not months. Our proven frameworks and templates accelerate delivery without sacrificing quality.",
  },
  {
    icon: Layers,
    title: "Custom-Built AI Systems",
    description: "No cookie-cutter solutions. Every automation is designed specifically for your unique business processes and goals.",
  },
  {
    icon: Target,
    title: "ROI-Focused Automation",
    description: "We measure success in dollars saved and revenue generated — not just tasks automated. Clear metrics from day one.",
  },
  {
    icon: Shield,
    title: "Scalable & Secure",
    description: "Enterprise-grade security and infrastructure designed to grow from startup scale to millions of operations.",
  },
];

export const WhyUsSection = () => {
  return (
    <section className="section-padding relative overflow-hidden bg-secondary/30">
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-accent font-semibold text-sm tracking-widest uppercase mb-4">
              Why Resonich
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Built Different,{" "}
              <span className="gradient-text">Built Better</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              With 8+ years of experience and 500+ successful projects, we've refined our approach to deliver maximum impact with minimum friction.
            </p>

            <div className="p-6 soft-card">
              <p className="text-foreground font-medium italic leading-relaxed">
                "Our mission is to simplify the complex, automate the mundane, and
                empower every business to focus on what they do best."
              </p>
              <p className="text-accent font-semibold mt-3 text-sm">— The Resonich Team</p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {differentiators.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="soft-card-hover p-6 group cursor-default"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/8 flex items-center justify-center mb-4 group-hover:bg-gradient-to-br group-hover:from-accent group-hover:to-brand-purple transition-all duration-500">
                  <item.icon className="w-6 h-6 text-accent group-hover:text-accent-foreground transition-colors duration-500" />
                </div>
                <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
