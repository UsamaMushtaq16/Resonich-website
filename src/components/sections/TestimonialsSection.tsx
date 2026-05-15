import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "COO, TechFlow Solutions",
    initials: "SM",
    content: "Resonich transformed our entire operation. Their AI automation reduced our data entry time by 75% and eliminated countless human errors. The ROI was visible within the first month.",
  },
  {
    name: "Michael Chen",
    role: "Marketing Director, GrowthLab",
    initials: "MC",
    content: "Their marketing tech support is exceptional. They integrated our CRM, email platform, and analytics into one seamless workflow. Campaign efficiency improved dramatically.",
  },
  {
    name: "Emily Rodriguez",
    role: "Founder & CEO, InnovateCo",
    initials: "ER",
    content: "What sets Resonich apart is their human touch. They didn't just implement AI — they trained our team, provided ongoing support, and genuinely cared about our success.",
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
            Trusted by Industry{" "}
            <span className="gradient-text">Leaders</span>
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
