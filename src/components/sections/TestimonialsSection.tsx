import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "SaaS Founder",
    role: "SaaS Founder",
    initials: "SF",
    content: "Resonich helped us launch our SaaS MVP in under a month. The speed, communication, and execution were far beyond what we experienced with previous agencies.",
  },
  {
    name: "Operations Manager",
    role: "Operations Manager",
    initials: "OM",
    content: "Their automation systems replaced hours of manual operational work every week. Huge efficiency boost for our team.",
  },
  {
    name: "Startup Founder",
    role: "Startup Founder",
    initials: "SF",
    content: "What stood out was their ability to understand business goals — not just build features.",
  },
];

export const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="section-padding relative overflow-hidden">
      <div className="container-custom relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-accent font-semibold text-sm tracking-widest uppercase mb-4"
          >
            Testimonials
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6"
          >
            Trusted by Growing{" "}
            <span className="gradient-text">Businesses</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="soft-card-hover p-8 relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-accent/10" />
              <div className="flex gap-1 mb-5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-muted-foreground mb-6 leading-relaxed text-sm">
                "{t.content}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-brand-purple flex items-center justify-center text-accent-foreground text-sm font-bold">
                  {t.initials}
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
