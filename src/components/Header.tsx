import { Mail, Menu, MessageCircle, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import BrandLogo from "@/components/BrandLogo";
import { contact } from "@/lib/contact";

const navLinks = [
  { href: "/services/software-solutions", label: "Services" },
  { href: "/#work", label: "Our work" },
  { href: "/#company", label: "Company" },
  { href: "/#contact", label: "Contact" },
];

const portalHref = "/internal";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const isHome = useLocation().pathname === "/";

  return (
    <header className={isHome
      ? "sticky top-0 z-50 -mb-16 border-b border-white/10 bg-brand-midnight/55 text-white backdrop-blur-lg"
      : "sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md"}
    >
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <div className={isHome ? "absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-xl bg-white px-2 py-1" : "flex shrink-0 items-center"}>
          <BrandLogo className="h-10 w-auto object-contain" />
        </div>

        <nav className={`hidden items-center gap-6 md:flex lg:gap-8 ${isHome ? "mr-auto" : ""}`} aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={isHome
                ? "text-sm text-white/75 transition-colors hover:text-brand-aqua"
                : "text-sm text-muted-foreground transition-colors hover:text-primary"}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button asChild variant="ghost" className={isHome
            ? "rounded-full px-3 text-xs text-white/75 hover:bg-white/10 hover:text-white"
            : "rounded-none px-2 text-xs text-muted-foreground hover:text-primary"}
          >
            <Link to={portalHref}>Staff portal</Link>
          </Button>
          <Button asChild variant={isHome ? "default" : "outline"} className={isHome
            ? "rounded-full bg-accent px-5 text-accent-foreground hover:bg-accent/90"
            : "rounded-none border-primary text-primary hover:bg-primary hover:text-primary-foreground"}
          >
            <a href={contact.whatsappHref} target="_blank" rel="noreferrer" aria-label="Message codalink on WhatsApp">
              <MessageCircle aria-hidden="true" /> WhatsApp
            </a>
          </Button>
          <a href={contact.emailHref} className={isHome
            ? "grid size-10 place-items-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-brand-aqua hover:text-brand-aqua"
            : "grid size-10 place-items-center border border-border text-muted-foreground transition-colors hover:text-primary"}
            aria-label={`Email codalink at ${contact.email}`}
          >
            <Mail aria-hidden="true" className="size-4" />
          </a>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <Button asChild variant="ghost" size="icon" className={isHome ? "rounded-full text-white hover:bg-white/10 hover:text-brand-aqua" : "rounded-none"} title="WhatsApp codalink">
            <a href={contact.whatsappHref} target="_blank" rel="noreferrer" aria-label="Message codalink on WhatsApp">
              <MessageCircle aria-hidden="true" />
            </a>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className={isHome ? "rounded-full text-white hover:bg-white/10 hover:text-brand-aqua" : "rounded-none"}
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <nav className={isHome
          ? "border-t border-white/10 bg-brand-midnight px-5 py-4 text-white sm:px-8 md:hidden"
          : "border-t border-border bg-background px-5 py-4 sm:px-8 md:hidden"}
          aria-label="Mobile navigation"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setMenuOpen(false)}
                className={isHome ? "py-3 text-sm text-white/80 hover:text-brand-aqua" : "py-3 text-sm text-foreground"}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to={portalHref}
              onClick={() => setMenuOpen(false)}
              className={isHome
                ? "border-t border-white/10 py-3 text-sm font-semibold text-brand-aqua"
                : "border-t border-border py-3 text-sm font-semibold text-primary"}
            >
              Staff portal
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
