import { motion } from "framer-motion";
import { ArrowRight, CircleCheck } from "lucide-react";

const result = {
  title: "AI SaaS MVP Launch",
  before: "Founder stuck with wireframes, freelancers, and delayed timelines for months.",
  after: "Functional SaaS MVP launched within weeks with authentication, payments, AI workflows, and dashboard systems.",
  metrics: [
    { value: "4", suffix: " Week Launch", label: "Time to Market" },
    { value: "70%", suffix: "", label: "Lower Initial Cost" },
    { value: "Faster", suffix: "", label: "Investor & User Validation" },
  ],
};

export const ResultsSection = () => {
  return (
    <section id="results" className="section-padding relative overflow-hidden">
      <div className="container-custom relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-accent font-semibold text-sm tracking-widest uppercase mb-4"
          >
            Results
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6"
          >
            Real Business{" "}
            <span className="gradient-text">Impact</span>
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="soft-card p-8 md:p-10">
            {/* Title */}
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-brand-purple flex items-center justify-center text-accent-foreground font-bold text-lg flex-shrink-0">
                AI
              </div>
              <div>
                <h3 className="font-display font-bold text-2xl text-foreground">{result.title}</h3>
              </div>
            </div>

            {/* Before / After */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="p-6 rounded-2xl bg-destructive/5 border border-destructive/10">
                <span className="text-xs font-bold text-destructive block mb-3 tracking-widest uppercase">Before</span>
                <p className="text-muted-foreground leading-relaxed">{result.before}</p>
              </div>
              <div className="p-6 rounded-2xl bg-accent/5 border border-accent/10">
                <span className="text-xs font-bold text-accent block mb-3 tracking-widest uppercase">After</span>
                <p className="text-muted-foreground leading-relaxed">{result.after}</p>
              </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {result.metrics.map((metric) => (
                <div key={metric.label} className="text-center p-5 rounded-xl bg-foreground/3 border border-border/40">
                  <div className="font-display text-2xl md:text-3xl font-bold text-accent mb-1">
                    {metric.value}{metric.suffix}
                  </div>
                  <div className="text-muted-foreground text-sm">{metric.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};