import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";

const footerLinks = {
  services: [
    { name: "AI Automation", href: "#services" },
    { name: "Custom AI Agents", href: "#services" },
    { name: "CRM Automation", href: "#services" },
    { name: "Chatbots & Voice AI", href: "#services" },
  ],
  company: [
    { name: "About Us", href: "#about" },
    { name: "Case Studies", href: "#testimonials" },
    { name: "Blog", href: "#blog" },
    { name: "Careers", href: "#" },
  ],
};

const socialLinks = [
  {
    href: "https://www.linkedin.com/company/104650422/",
    label: "LinkedIn",
    icon: Linkedin,
  },
  {
    href: "https://www.instagram.com/resonich__/",
    label: "Instagram",
    icon: Instagram,
  },
  {
    href: "https://www.facebook.com/profile.php?id=61580536077919",
    label: "Facebook",
    icon: Facebook,
  },
];

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.67a8.18 8.18 0 0 0 4.78 1.52V6.73a4.85 4.85 0 0 1-1.01-.04z"/>
  </svg>
);

export const Footer = () => {
  return (
    <footer className="border-t border-border/40 bg-secondary/20">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="flex flex-col gap-5 mb-5">
            <div className="flex items-center gap-3">
              <img 
                src="/resonich.png" 
                alt="Resonich AI Solutions" 
                className="h-12 w-auto object-contain"
              />
            </div>
            <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
              AI-powered SaaS MVPs, automation systems, and scalable digital products for modern businesses.
            </p>  
            <div className="flex gap-3">
              {socialLinks.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-accent hover:bg-accent/10 transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
              <a
                href="https://www.tiktok.com/@resonich?lang=en"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-accent hover:bg-accent/10 transition-all duration-300"
              >
                <TikTokIcon />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4 text-sm">Services</h4>
            <ul className="space-y-2.5">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-muted-foreground text-sm hover:text-accent transition-colors duration-300">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4 text-sm">Company</h4>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-muted-foreground text-sm hover:text-accent transition-colors duration-300">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4 text-sm">Contact</h4>
            <ul className="space-y-2.5">
              {[
                { icon: Mail, text: "info@resonich.com" },
                { icon: Phone, text: "+92 320 9472753" },
                { icon: MapPin, text: "Valencia D Block, Lahore, Pakistan" },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-2 text-muted-foreground text-sm">
                  <Icon className="w-3.5 h-3.5" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border/40 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground/50 text-xs">
            © 2025 Resonich. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Terms", "Privacy", "Cookies"].map((link) => (
              <a key={link} href="#" className="text-muted-foreground/50 hover:text-muted-foreground text-xs transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
