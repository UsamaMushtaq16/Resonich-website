import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What types of MVPs do you build?",
    answer: "AI SaaS products, internal tools, marketplaces, automation platforms, dashboards, and custom business systems.",
  },
  {
    question: "How fast can you launch an MVP?",
    answer: "Most MVPs are delivered within 3–4 weeks depending on scope and features.",
  },
  {
    question: "Do you work with non-technical founders?",
    answer: "Yes. We handle strategy, development, deployment, and technical guidance end-to-end.",
  },
  {
    question: "Can you improve existing SaaS products?",
    answer: "Absolutely. We help optimize, automate, redesign, and scale existing systems.",
  },
  {
    question: "Do you provide ongoing support?",
    answer: "Yes. We offer maintenance, scaling, automation upgrades, and long-term technical support.",
  },
];

export const FAQSection = () => {
  return (
    <section className="section-padding relative overflow-hidden bg-secondary/30">
      <div className="container-custom relative z-10">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block text-accent font-semibold text-sm tracking-widest uppercase mb-4"
            >
              FAQ
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6"
            >
              Frequently Asked{" "}
              <span className="gradient-text">Questions</span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="soft-card px-6 data-[state=open]:border-accent/20 transition-colors"
                >
                  <AccordionTrigger className="text-left font-display font-semibold text-foreground hover:text-accent transition-colors py-5 text-sm md:text-base">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5 text-sm leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
