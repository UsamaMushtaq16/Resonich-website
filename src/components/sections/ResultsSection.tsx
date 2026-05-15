import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useEffect, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const results = [
  {
    company: "BrandForge AI",
    industry: "Personal Branding Automation",
    before: "Manual LinkedIn content creation, inconsistent posting and low visibility",
    after: "AI agent fully automating content creation, scheduling, and optimization",
    metrics: [
      { label: "Content Automation", value: 90, suffix: "%" },
      { label: "Posting Consistency", value: 3, suffix: "x" },
      { label: "Hours Saved/Week", value: 20, suffix: "hrs" },
    ],
  },
  {
    company: "SalesFlow Systems",
    industry: "Sales Automation",
    before: "Leads manually handled across forms, emails, and spreadsheets. Missed follow-ups",
    after: "End-to-end automated sales system with CRM, scheduling, and deal tracking",
    metrics: [
      { label: "Lead Capture", value: 100, suffix: "%" },
      { label: "Faster Response", value: 70, suffix: "%" },
      { label: "Hours Saved/Week", value: 30, suffix: "hrs" },
    ],
  },
  {
    company: "ClientSync AI",
    industry: "Client Communication Automation",
    before: "Manual weekly client updates from scattered project data. Time-consuming",
    after: "AI system generating automated weekly reports from real-time data",
    metrics: [
      { label: "Efficiency Increase", value: 93, suffix: "%" },
      { label: "Report Generation", value: 5, suffix: " mins" },
      { label: "Hours Saved/Week", value: 15, suffix: "hrs" },
    ],
  },
  {
    company: "TaskFlow Manager",
    industry: "Project Management Automation",
    before: "Incomplete tasks left untracked. Messy ClickUp boards and missed deadlines",
    after: "AI agent auto-rescheduling tasks and maintaining clean workflows",
    metrics: [
      { label: "Task Tracking", value: 100, suffix: "%" },
      { label: "Workflow Cleanliness", value: 80, suffix: "%" },
      { label: "Hours Saved/Week", value: 10, suffix: "hrs" },
    ],
  },
  {
    company: "OpsGuard Monitor",
    industry: "Workflow Monitoring Automation",
    before: "No visibility into automation failures. Delayed issue detection causing breakdowns",
    after: "Real-time monitoring system with instant Slack alerts",
    metrics: [
      { label: "Issue Resolution", value: 90, suffix: "% faster" },
      { label: "Critical Failures Missed", value: 0, suffix: "" },
      { label: "Detection Delay", value: 0, suffix: " mins" },
    ],
  },
  {
    company: "PipelinePro AI",
    industry: "Sales Automation",
    before: "Disconnected sales tools and manual scheduling. Leads falling through the cracks",
    after: "Unified automation handling leads, meetings, and CRM updates",
    metrics: [
      { label: "Faster Lead Processing", value: 85, suffix: "%" },
      { label: "Conversion Efficiency", value: 2, suffix: "x" },
      { label: "Hours Saved/Week", value: 25, suffix: "hrs" },
    ],
  },
  {
    company: "TaxFlow Automation",
    industry: "Finance Automation",
    before: "Manual tax data collection and approval workflows. High risk of errors and delays",
    after: "Zapier-powered system automating tax collection, records, and approvals",
    metrics: [
      { label: "Process Automation", value: 95, suffix: "%" },
      { label: "Accuracy", value: 99, suffix: "%" },
      { label: "Hours Saved/Week", value: 20, suffix: "hrs" },
    ],
  },
];

// Total slides: each "page" shows 2 cards, so we have ceil(7/2) = 4 pages
// Page 0: [0,1], Page 1: [2,3], Page 2: [4,5], Page 3: [6]
const CARDS_PER_SLIDE = 2;
const TOTAL_PAGES = Math.ceil(results.length / CARDS_PER_SLIDE);
const AUTO_SLIDE_INTERVAL = 4000;

function AnimatedCounter({ value, suffix, inView }: { value: number; suffix: string; inView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1500;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      setCount(Math.floor(progress * value));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, value]);

  return <span>{count}{suffix}</span>;
}

function ResultCard({ result, inView }: { result: typeof results[0]; inView: boolean }) {
  return (
    <div className="soft-card p-6 flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-brand-purple flex items-center justify-center text-accent-foreground font-bold text-sm flex-shrink-0">
          {result.company.charAt(0)}
        </div>
        <div>
          <h3 className="font-display font-semibold text-foreground text-base leading-tight">{result.company}</h3>
          <span className="text-muted-foreground text-xs">{result.industry}</span>
        </div>
      </div>

      {/* Before / After */}
      <div className="grid grid-cols-2 gap-3 mb-5 flex-1">
        <div className="p-3 rounded-xl bg-destructive/5 border border-destructive/10">
          <span className="text-xs font-semibold text-destructive block mb-1">BEFORE</span>
          <p className="text-muted-foreground text-xs leading-relaxed">{result.before}</p>
        </div>
        <div className="p-3 rounded-xl bg-accent/5 border border-accent/10">
          <span className="text-xs font-semibold text-accent block mb-1">AFTER</span>
          <p className="text-muted-foreground text-xs leading-relaxed">{result.after}</p>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-3 gap-2">
        {result.metrics.map((metric) => (
          <div key={metric.label} className="text-center p-2 rounded-xl bg-foreground/3 border border-border/40">
            <div className="font-display text-lg font-bold text-accent">
              <AnimatedCounter value={metric.value} suffix={metric.suffix} inView={inView} />
            </div>
            <div className="text-muted-foreground text-[10px] mt-0.5 leading-tight">{metric.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export const ResultsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(0);
  const [paused, setPaused] = useState(false);

  const goToPage = useCallback((newPage: number, dir: number) => {
    setDirection(dir);
    setPage(newPage);
  }, []);

  const prev = () => {
    const newPage = (page - 1 + TOTAL_PAGES) % TOTAL_PAGES;
    goToPage(newPage, -1);
  };

  const next = useCallback(() => {
    const newPage = (page + 1) % TOTAL_PAGES;
    goToPage(newPage, 1);
  }, [page, goToPage]);

  // Auto-slide
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => next(), AUTO_SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, [next, paused]);

  const variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 80 : -80 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -80 : 80 }),
  };

  const visibleCards = results.slice(page * CARDS_PER_SLIDE, page * CARDS_PER_SLIDE + CARDS_PER_SLIDE);

  return (
    <section className="section-padding relative overflow-hidden" ref={ref}>
      <div className="container-custom relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-accent font-semibold text-sm tracking-widest uppercase mb-4"
          >
            Results
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6"
          >
            Real Impact,{" "}
            <span className="gradient-text">Real Numbers</span>
          </motion.h2>
        </div>

        {/* Carousel */}
        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="overflow-hidden rounded-2xl">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={page}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {visibleCards.map((result) => (
                  <ResultCard key={result.company} result={result} inView={inView} />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prev}
            className="absolute -left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-border bg-background/80 backdrop-blur-sm flex items-center justify-center text-foreground/60 hover:text-foreground hover:border-accent/50 transition-all duration-200 shadow-md z-10"
            aria-label="Previous"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={next}
            className="absolute -right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-border bg-background/80 backdrop-blur-sm flex items-center justify-center text-foreground/60 hover:text-foreground hover:border-accent/50 transition-all duration-200 shadow-md z-10"
            aria-label="Next"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Dot Indicators */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {Array.from({ length: TOTAL_PAGES }).map((_, i) => (
            <button
              key={i}
              onClick={() => goToPage(i, i > page ? 1 : -1)}
              className={`rounded-full transition-all duration-300 ${
                i === page
                  ? "w-6 h-2 bg-accent"
                  : "w-2 h-2 bg-foreground/20 hover:bg-foreground/40"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Auto-slide progress bar */}
        {!paused && (
          <div className="mt-4 max-w-3xl mx-auto h-0.5 bg-border/30 rounded-full overflow-hidden">
            <motion.div
              key={page}
              className="h-full bg-accent/50 rounded-full"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: AUTO_SLIDE_INTERVAL / 1000, ease: "linear" }}
            />
          </div>
        )}
      </div>
    </section>
  );
};
