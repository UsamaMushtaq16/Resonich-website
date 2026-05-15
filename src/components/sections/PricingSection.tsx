import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Starter",
    price: "$997",
    period: "/month",
    description: "For small businesses starting their automation journey.",
    features: [
      "Up to 5 workflow automations",
      "Basic AI integration",
      "Email support",
      "Monthly strategy call",
      "Standard integrations",
    ],
    popular: false,
    cta: "Get Started",
  },
  {
    name: "Professional",
    price: "$2,497",
    period: "/month",
    description: "For growing companies needing comprehensive automation.",
    features: [
      "Up to 20 workflow automations",
      "Advanced AI & custom models",
      "Priority support",
      "Weekly strategy calls",
      "Premium integrations",
      "Marketing automation",
      "Dedicated account manager",
    ],
    popular: true,
    cta: "Start Free Trial",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Full-scale automation for large organizations.",
    features: [
      "Unlimited automations",
      "Custom AI development",
      "24/7 phone, chat & email",
      "On-demand strategy sessions",
      "Custom APIs & integrations",
      "Full marketing stack",
      "Dedicated team",
    ],
    popular: false,
    cta: "Contact Sales",
  },
];

export const PricingSection = () => {
  return (
    <section id="pricing" className="section-padding relative overflow-hidden bg-secondary/30">
      <div className="container-custom relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-accent font-semibold text-sm tracking-widest uppercase mb-4"
          >
            Pricing
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6"
          >
            Transparent Pricing,{" "}
            <span className="gradient-text">Real Value</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-lg"
          >
            All plans include onboarding support and a 30-day satisfaction guarantee.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative rounded-2xl p-8 flex flex-col h-full ${
                plan.popular
                  ? "bg-card border-2 border-accent/30 shadow-lg"
                  : "soft-card"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-accent to-brand-purple text-accent-foreground px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-md">
                  <Sparkles className="w-3.5 h-3.5" />
                  Most Popular
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="font-display font-bold text-xl text-foreground mb-2">
                  {plan.name}
                </h3>
                <div className="flex items-baseline justify-center gap-1 mb-3">
                  <span className="font-display text-4xl font-bold text-foreground">
                    {plan.price}
                  </span>
                  <span className="text-muted-foreground text-sm">{plan.period}</span>
                </div>
                <p className="text-muted-foreground text-sm">{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-8 flex-grow">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto">
                <Button
                variant={plan.popular ? "glow" : "outline"}
                size="lg"
                className="w-full"
              >
                {plan.cta}
              </Button>
            </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
