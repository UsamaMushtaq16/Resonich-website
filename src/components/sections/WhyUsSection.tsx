import { motion } from "framer-motion";
import { Zap, Target, Layers, HeartHandshake } from "lucide-react";

const differentiators = [
  {
    icon: Zap,
    title: "Faster MVP Delivery",
    description: "Launch production-ready MVPs in 3–4 weeks instead of waiting months with traditional agencies.",
  },
  {
    icon: Target,
    title: "Business-First Development",
    description: "Every feature is built around validation, revenue, automation, and operational efficiency.",
  },
  {
    icon: Layers,
    title: "Scalable Systems",
    description: "We build clean, scalable architectures designed to grow with your users and business.",
  },
  {
    icon: HeartHandshake,
    title: "Long-Term Partnership",
    description: "From MVP to scaling phase, we stay involved to improve systems and support growth.",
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
              Built for Speed,{" "}
              <span className="gradient-text">Built for Results</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              We help businesses move faster without sacrificing quality. No bloated timelines. No unnecessary complexity. Just scalable AI solutions focused on business outcomes.
            </p>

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
