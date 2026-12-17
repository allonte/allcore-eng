import { contact } from "@/lib/contact";
import type { MouseEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import BrandLogo from "@/components/BrandLogo";

export default function Footer() {
  const location = useLocation();
  const handleSectionClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    const hash = href.slice(href.indexOf("#"));
    if (location.pathname === "/" && location.hash === hash) {
      event.preventDefault();
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer className="bg-foreground px-5 py-12 text-background sm:px-8 sm:py-16 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-[1.4fr_0.8fr_1fr]">
          <div>
            <BrandLogo className="h-12 w-auto object-contain" onDarkBackground />
            <p className="mt-4 font-mono text-xs text-background/75">
              Your problems, our engineering.
            </p>
          </div>

          <div className="flex flex-col items-start gap-3">
            <p className="font-mono text-xs uppercase text-background/55">Explore</p>
            <Link to="/#services" onClick={(event) => handleSectionClick(event, "/#services")} className="text-sm text-background/85 transition-colors hover:text-accent">Services</Link>
            <Link to="/#work" onClick={(event) => handleSectionClick(event, "/#work")} className="text-sm text-background/85 transition-colors hover:text-accent">Our work</Link>
            <Link to="/#company" onClick={(event) => handleSectionClick(event, "/#company")} className="text-sm text-background/85 transition-colors hover:text-accent">Company</Link>
            <Link to="/#contact" onClick={(event) => handleSectionClick(event, "/#contact")} className="text-sm text-background/85 transition-colors hover:text-accent">Contact</Link>
          </div>

          <div className="flex flex-col items-start gap-3">
            <p className="font-mono text-xs uppercase text-background/55">Talk to codalink</p>
            <a href={contact.emailHref} className="text-sm text-background transition-colors hover:text-accent">
              {contact.email}
            </a>
            <a href={contact.whatsappHref} target="_blank" rel="noreferrer" className="text-sm text-background transition-colors hover:text-accent">
              WhatsApp {contact.phone}
            </a>
            <a href={contact.phoneHref} className="text-sm text-background/70 transition-colors hover:text-accent">
              Call {contact.phone}
            </a>
          </div>
        </div>
        <div className="mt-10 border-t border-background/20 pt-5">
          <p className="text-xs text-background/60">© {new Date().getFullYear()} codalink</p>
        </div>
      </div>
    </footer>
  );
}
