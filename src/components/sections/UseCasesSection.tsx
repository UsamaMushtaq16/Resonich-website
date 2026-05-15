import { motion } from "framer-motion";
import { TrendingUp, Headphones, Settings, Megaphone, ArrowRight } from "lucide-react";

const useCases = [
  {
    icon: TrendingUp,
    category: "Sales",
    title: "Automate Lead Qualification",
    problem: "Sales reps wasting 60% of time on unqualified leads",
    solution: "AI agents score, qualify, and route leads instantly — reps only talk to hot prospects",
    metric: "3x faster pipeline velocity",
  },
  {
    icon: Headphones,
    category: "Support",
    title: "24/7 Intelligent Support",
    problem: "Tickets piling up, slow response times, burned-out agents",
    solution: "AI chatbots resolve 80% of tier-1 tickets, escalating complex issues to humans",
    metric: "80% reduction in response time",
  },
  {
    icon: Settings,
    category: "Operations",
    title: "End-to-End Process Automation",
    problem: "Manual data entry across disconnected systems",
    solution: "Automated workflows sync data across your entire stack in real-time",
    metric: "30+ hours saved per week",
  },
  {
    icon: Megaphone,
    category: "Marketing",
    title: "Smart Campaign Automation",
    problem: "Generic campaigns with low engagement and poor ROI",
    solution: "AI-driven personalization, timing optimization, and automated A/B testing",
    metric: "2.5x higher conversion rate",
  },
];

export const UseCasesSection = () => {
  return (
    <section id="solutions" className="section-padding relative overflow-hidden">
      <div className="container-custom relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-accent font-semibold text-sm tracking-widest uppercase mb-4"
          >
            Use Cases
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6"
          >
            Real Problems,{" "}
            <span className="gradient-text">AI Solutions</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {useCases.map((uc, index) => (
            <motion.div
              key={uc.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="soft-card-hover p-8 group cursor-default"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-accent/8 flex items-center justify-center">
                  <uc.icon className="w-5 h-5 text-accent" />
                </div>
                <span className="text-accent text-sm font-semibold tracking-wider uppercase">
                  {uc.category}
                </span>
              </div>

              <h3 className="font-display font-semibold text-xl text-foreground mb-4">
                {uc.title}
              </h3>

              <div className="space-y-3 mb-6">
                <div className="flex gap-3">
                  <span className="text-destructive text-xs font-bold mt-1 shrink-0">PROBLEM</span>
                  <p className="text-muted-foreground text-sm">{uc.problem}</p>
                </div>
                <div className="flex gap-3">
                  <span className="text-accent text-xs font-bold mt-1 shrink-0">SOLUTION</span>
                  <p className="text-muted-foreground text-sm">{uc.solution}</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border/50">
                <span className="font-display font-bold text-accent">{uc.metric}</span>
                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all duration-300" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
