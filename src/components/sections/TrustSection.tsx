import { motion } from "framer-motion";

const clients = [
  { name: "TechFlow", logo: "/teach flow.png" },
  { name: "GrowthLab", logo: "/growth lab.png" },
  { name: "InnovateCo", logo: "/innovate co.png" },
  { name: "ScaleUp", logo: "/scaleup.png" },
  { name: "Meridian", logo: "/meridian.png" },
  { name: "NexGen", logo: "/nexgen.png" },
  { name: "Vertex", logo: "/vertex.png" },
];

export const TrustSection = () => {
  return (
    <section className="py-10 border-y border-border/40 relative overflow-hidden">
      <div className="container-custom relative z-10">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-foreground/80 text-sm font-medium tracking-widest uppercase mb-10"
        >
          Trusted by growing companies worldwide
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8"
        >
          {clients.map((client, i) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.05 }}
              className="flex items-center justify-center"
            >
              <img
                src={client.logo}
                alt={client.name}
                className=" w-auto max-w-[120px] object-contain"
               
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
