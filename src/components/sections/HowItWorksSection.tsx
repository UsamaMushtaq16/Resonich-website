import { motion } from "framer-motion";
import { Search, Code, Rocket, TrendingUp } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Strategy",
    description: "We analyze your idea, workflows, goals, and technical requirements to create a clear execution roadmap.",
  },
  {
    icon: Code,
    title: "Build",
    description: "Our team designs and develops your MVP, AI system, or automation stack using scalable modern technologies.",
  },
  {
    icon: Rocket,
    title: "Launch",
    description: "We deploy, test, optimize, and integrate everything into your business operations.",
  },
  {
    icon: TrendingUp,
    title: "Scale",
    description: "After launch, we help improve, automate, and scale your systems based on real user feedback and business growth.",
  },
];

export const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="section-padding relative overflow-hidden bg-secondary/30">
      <div className="container-custom relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-accent font-semibold text-sm tracking-widest uppercase mb-4"
          >
            How It Works
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6"
          >
            From Idea to{" "}
            <span className="gradient-text">Launch in Weeks</span>
          </motion.h2>
        </div>

        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                className="relative text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="relative mx-auto w-20 h-20 rounded-2xl bg-card border border-border/60 shadow-sm flex items-center justify-center mb-6 group"
                >
                  <step.icon className="w-8 h-8 text-accent" />
                  <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-accent text-xs font-bold text-accent-foreground flex items-center justify-center shadow-sm">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </motion.div>

                <h3 className="font-display font-semibold text-xl text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
