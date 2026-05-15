import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PopupModal } from "react-calendly";

const navLinks = [
  { name: "Services", href: "#services" },
  { name: "How It Works", href: "#how-it-works" },
  { name: "Solutions", href: "#solutions" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCalendlyOpen, setIsCalendlyOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, delay: 1.8 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border/50 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="container-custom">
        <nav className="flex items-center justify-between h-20 sm:h-24 lg:h-32 transition-all duration-300">
          <a href="#" className="flex items-center gap-0">
            <img
              src="/resonich.png"
              alt="Resonich AI Solutions"
              className="h-12 sm:h-16 lg:h-24 w-auto object-contain transition-all duration-300"
            />
          </a>

          <div className="hidden lg:flex items-center gap-4 lg:gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-black hover:text-accent hover:bg-accent/5 px-4 py-2 rounded-full hover:scale-105 hover:-translate-y-0.5 transition-all duration-300 inline-block"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">

            <Button variant="glow" size="default" onClick={(e) => { e.preventDefault(); setIsCalendlyOpen(true); }}>
              Book a Call
            </Button>
          </div>

          <button
            className="lg:hidden p-2 text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-card border border-border/60 rounded-2xl mb-4 overflow-hidden shadow-lg"
          >
            <div className="p-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-foreground/90 font-medium px-4 py-2 rounded-lg hover:bg-foreground/90 hover:text-background hover:scale-105 hover:translate-x-2 transition-all duration-300 origin-left"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <Button variant="glow" size="lg" className="mt-4" onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); setIsCalendlyOpen(true); }}>
                Book a Call
              </Button>
            </div>
          </motion.div>
        )}
        <PopupModal 
          url="https://calendly.com/rizwansajid2918/discovery-call" 
          onModalClose={() => setIsCalendlyOpen(false)} 
          open={isCalendlyOpen} 
          rootElement={document.getElementById("root") as HTMLElement} 
        />
      </div>
    </motion.header>
  );
};
