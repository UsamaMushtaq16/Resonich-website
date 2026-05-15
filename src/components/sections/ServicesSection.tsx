import { motion } from "framer-motion";
import { Bot, Workflow, BarChart3, MessageSquare, Puzzle, Cpu } from "lucide-react";

const services = [
  {
    icon: Cpu,
    title: "AI Workflow Automation",
    description: "Transform repetitive tasks into intelligent systems that learn, adapt, and execute with precision — reducing manual work by up to 80%.",
  },
  {
    icon: Bot,
    title: "Custom AI Agents",
    description: "Purpose-built AI agents that handle complex decisions, research, and execution autonomously within your existing processes.",
  },
  {
    icon: Workflow,
    title: "CRM & Business Automation",
    description: "Connect your entire tech stack into unified workflows. Salesforce, HubSpot, and custom CRM automations that eliminate data silos.",
  },
  {
    icon: MessageSquare,
    title: "Chatbots & Voice AI",
    description: "Deploy intelligent conversational AI that handles customer support, qualifies leads, and books meetings around the clock.",
  },
  {
    icon: Puzzle,
    title: "Internal Tools & Integrations",
    description: "Custom API integrations, webhook setups, and internal dashboards that make your software ecosystem work in harmony.",
  },
  {
    icon: BarChart3,
    title: "Marketing Automation",
    description: "Data-driven marketing workflows from lead capture to conversion — automated email sequences, analytics, and campaign optimization.",
  },
];

export const ServicesSection = () => {
  return (
    <section id="services" className="section-padding relative overflow-hidden">
      <div className="container-custom relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-accent font-semibold text-sm tracking-widest uppercase mb-4"
          >
            Services
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6"
          >
            Everything You Need to{" "}
            <span className="gradient-text">Automate & Scale</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-lg"
          >
            End-to-end AI solutions that transform how your business operates.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="soft-card-hover p-8 group cursor-default"
            >
              <div className="w-14 h-14 rounded-2xl bg-accent/8 flex items-center justify-center mb-6 group-hover:bg-gradient-to-br group-hover:from-accent group-hover:to-brand-purple group-hover:shadow-md transition-all duration-500">
                <service.icon className="w-7 h-7 text-accent group-hover:text-accent-foreground transition-colors duration-500" />
              </div>
              <h3 className="font-display font-semibold text-xl text-foreground mb-3 group-hover:text-accent transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
