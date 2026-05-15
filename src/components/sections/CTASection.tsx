import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PopupModal } from "react-calendly";
import { useState } from "react";

export const CTASection = () => {
  const [isCalendlyOpen, setIsCalendlyOpen] = useState(false);

  return (
    <section className="section-padding relative overflow-hidden">
      {/* Subtle radial accent */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.04, 0.08, 0.04] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, hsl(230 80% 56% / 0.1), transparent 70%)" }}
      />

      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-card border border-border/60 rounded-full px-4 py-2 mb-8 shadow-sm"
          >
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-muted-foreground text-sm font-medium">
              Ready to Transform Your Business?
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-4xl lg:text-6xl font-bold text-foreground mb-6"
          >
            Start Your Automation{" "}
            <span className="gradient-text">Journey Today</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            Join 500+ businesses that have transformed their operations.
            Get started with a free consultation — no commitment required.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button variant="glow" size="xl" className="group" onClick={(e) => { e.preventDefault(); setIsCalendlyOpen(true); }}>
              Schedule Free Consultation
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="heroOutline" size="xl">
              View Case Studies
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-muted-foreground/50 text-sm mt-8"
          >
            ✓ No credit card required &nbsp;&nbsp; ✓ 30-day guarantee &nbsp;&nbsp; ✓ Cancel anytime
          </motion.p>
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
