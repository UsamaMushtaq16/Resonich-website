import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What exactly does Resonich do?",
    answer: "Resonich is an AI automation agency that helps businesses streamline operations through intelligent automation. We combine cutting-edge AI with human expertise to create custom workflows, integrate your tech stack, and provide ongoing support.",
  },
  {
    question: "How long does implementation take?",
    answer: "Simple integrations can be done within a week, while comprehensive automation systems typically take 2-4 weeks. During our discovery call, we'll provide a detailed timeline specific to your needs.",
  },
  {
    question: "Do I need technical knowledge?",
    answer: "Not at all. We handle all the technical complexity. We'll set up, maintain, and optimize your automations, and provide training so your team feels comfortable with the new systems.",
  },
  {
    question: "Can you integrate with our existing tools?",
    answer: "Absolutely. We specialize in integrating a wide range of tools — Salesforce, HubSpot, Slack, Shopify, and custom software. We can create seamless connections across your entire tech stack.",
  },
  {
    question: "Is there a minimum contract period?",
    answer: "Our standard plans are month-to-month with no long-term commitment. We offer discounted rates for annual commitments. If you're not satisfied within the first 30 days, we'll make it right or offer a refund.",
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
