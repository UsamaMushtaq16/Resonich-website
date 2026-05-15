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
      transition={{ duration: 0.6, delay: 1.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white/70 backdrop-blur-2xl border-b border-[#e4e4f0] shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="container-custom">
        <nav className="flex items-center justify-between h-16 sm:h-20 lg:h-24 transition-all duration-300">
          <a href="#" className="flex items-center gap-0">
            <img
              src="/resonich.png"
              alt="Resonich AI Solutions"
              className="h-14 sm:h-16 lg:h-20 w-auto object-contain transition-all duration-300"
            />
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-[#6b6680] hover:text-[#1e1b2e] hover:bg-[#f0eff5] px-4 py-2 rounded-lg transition-all duration-300"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <Button
              className="bg-gradient-to-r from-[#4B2B8E] to-[#C8348C] text-white border-0 rounded-xl px-5 py-2.5 text-sm font-semibold shadow-lg shadow-[#4B2B8E]/20 hover:shadow-[#4B2B8E]/40 hover:scale-[1.02] transition-all duration-300"
              onClick={(e) => { e.preventDefault(); setIsCalendlyOpen(true); }}
            >
              Book a Call
            </Button>
          </div>

          <button
            className="lg:hidden p-2 text-[#6b6680] hover:text-[#1e1b2e]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>

        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white/90 backdrop-blur-2xl border border-[#e4e4f0] rounded-2xl mb-4 overflow-hidden shadow-lg"
          >
            <div className="p-6 flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-[#6b6680] font-medium px-4 py-2.5 rounded-lg hover:bg-[#f0eff5] hover:text-[#1e1b2e] transition-all duration-300"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <Button
                className="mt-2 bg-gradient-to-r from-[#4B2B8E] to-[#C8348C] text-white border-0 rounded-xl py-3 text-sm font-semibold shadow-lg"
                onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); setIsCalendlyOpen(true); }}
              >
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
