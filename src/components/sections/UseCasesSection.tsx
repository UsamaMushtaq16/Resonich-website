import { motion } from "framer-motion";
import { TrendingUp, Headphones, Settings, Users, ArrowRight, CircleCheck } from "lucide-react";

const useCases = [
  {
    icon: TrendingUp,
    category: "SaaS Founders",
    title: "Launch & Validate MVPs Faster",
    problem: "Founders spending 6–12 months and huge budgets building MVPs before validating demand.",
    solution: "We build lean AI SaaS MVPs fast so founders can test, launch, pitch, and iterate quickly.",
    benefit: "Faster go-to-market",
  },
  {
    icon: Settings,
    category: "SMB Automation",
    title: "Automate Repetitive Operations",
    problem: "Teams wasting hours every week on repetitive operational tasks.",
    solution: "AI automation systems that handle workflows, reporting, lead management, and internal operations automatically.",
    benefit: "Save 20+ hours weekly",
  },
  {
    icon: Headphones,
    category: "Customer Support",
    title: "24/7 Intelligent Support",
    problem: "Slow support response times and overloaded teams.",
    solution: "AI chatbots and support systems that resolve common queries instantly and escalate complex issues when needed.",
    benefit: "24/7 automated support",
  },
  {
    icon: Users,
    category: "Lead Generation",
    title: "Capture & Convert More Leads",
    problem: "Leads getting lost due to slow follow-ups and disconnected systems.",
    solution: "Automated lead capture, qualification, CRM updates, and outreach workflows powered by AI.",
    benefit: "Faster response, more conversions",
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
            Real Problems.{" "}
            <span className="gradient-text">Practical AI Solutions.</span>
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

              <div className="flex items-center gap-2 pt-4 border-t border-border/50">
                <CircleCheck className="w-4 h-4 text-accent" />
                <span className="font-display font-semibold text-accent text-sm">{uc.benefit}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
