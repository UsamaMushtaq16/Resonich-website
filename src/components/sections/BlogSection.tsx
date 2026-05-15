import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";

const blogPosts = [
  {
    title: "The Future of AI Automation: Trends to Watch in 2025",
    excerpt: "Explore the emerging trends in AI automation reshaping how businesses operate.",
    category: "AI Trends",
    readTime: "5 min",
  },
  {
    title: "5 Signs Your Business Needs Workflow Automation",
    excerpt: "Key indicators that suggest it's time to automate your business processes.",
    category: "Automation",
    readTime: "4 min",
  },
  {
    title: "Integrating Your Marketing Stack: A Complete Guide",
    excerpt: "Connect your CRM, email platform, and analytics for seamless automation.",
    category: "Marketing Tech",
    readTime: "7 min",
  },
];

export const BlogSection = () => {
  return (
    <section id="blog" className="section-padding relative overflow-hidden">
      <div className="container-custom relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block text-accent font-semibold text-sm tracking-widest uppercase mb-4"
            >
              Resources
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground"
            >
              Latest <span className="gradient-text">Insights</span>
            </motion.h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="soft-card-hover overflow-hidden group cursor-pointer"
            >
              <div className="aspect-video bg-secondary/50 flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-accent/8 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <span className="text-accent font-display font-bold text-sm">AI</span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-2.5 py-1 bg-accent/8 text-accent rounded-full text-xs font-medium">
                    {post.category}
                  </span>
                  <span className="text-muted-foreground text-xs flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2 group-hover:text-accent transition-colors duration-300">
                  {post.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">{post.excerpt}</p>
                <span className="text-accent text-sm font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all duration-300">
                  Read More <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
