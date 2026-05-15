import { motion } from "framer-motion";
import { Bot, Workflow, MessageSquare, Puzzle, Rocket, LayoutDashboard, Share2 } from "lucide-react";

const services = [
  {
    icon: Rocket,
    title: "AI SaaS MVP Development",
    description: "Launch your SaaS idea with a fast, scalable MVP designed for validation, traction, and investor demos — without wasting months on development.",
  },
  {
    icon: Workflow,
    title: "AI Workflow Automation",
    description: "Replace repetitive manual work with AI-powered workflows that save time, reduce errors, and scale operations automatically.",
  },
  {
    icon: Bot,
    title: "Custom AI Agents",
    description: "AI agents built for customer support, lead qualification, research, onboarding, operations, and internal business tasks.",
  },
  {
    icon: LayoutDashboard,
    title: "Internal Business Tools",
    description: "Custom dashboards, admin panels, CRMs, portals, and operational tools tailored to your workflows.",
  },
  {
    icon: Share2,
    title: "CRM & System Integrations",
    description: "Connect HubSpot, Salesforce, Stripe, Airtable, Slack, Google Workspace, and your existing tools into one automated ecosystem.",
  },
  {
    icon: MessageSquare,
    title: "AI Chatbots & Voice Systems",
    description: "Deploy intelligent AI chatbots and voice assistants that handle conversations, support, bookings, and lead capture 24/7.",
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
            AI-Powered Digital Solutions{" "}
            <span className="gradient-text">Built for Growth</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-lg"
          >
            Comprehensive AI services designed to help you launch, automate, and scale faster than ever.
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
