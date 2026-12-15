import { Mail, Menu, MessageCircle, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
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

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link to="/" className="flex items-center gap-3" aria-label="codalink home">
          <span className="grid size-9 place-items-center bg-accent font-mono text-sm font-bold text-accent-foreground">
            c
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-bold text-foreground">codalink</span>
            <span className="font-mono text-[10px] text-muted-foreground">ENGINEERING</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button asChild variant="ghost" className="rounded-none px-2 text-xs text-muted-foreground hover:text-primary">
            <Link to={portalHref}>Staff portal</Link>
          </Button>
          <Button asChild variant="outline" className="rounded-none border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            <a href={contact.whatsappHref} target="_blank" rel="noreferrer" aria-label="Message codalink on WhatsApp">
              <MessageCircle aria-hidden="true" /> WhatsApp
            </a>
          </Button>
          <a href={contact.emailHref} className="grid size-10 place-items-center border border-border text-muted-foreground transition-colors hover:text-primary" aria-label={`Email codalink at ${contact.email}`}>
            <Mail aria-hidden="true" className="size-4" />
          </a>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <Button asChild variant="ghost" size="icon" className="rounded-none" title="WhatsApp codalink">
            <a href={contact.whatsappHref} target="_blank" rel="noreferrer" aria-label="Message codalink on WhatsApp">
              <MessageCircle aria-hidden="true" />
            </a>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="rounded-none"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-border bg-background px-5 py-4 sm:px-8 md:hidden" aria-label="Mobile navigation">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-sm text-foreground"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to={portalHref}
              onClick={() => setMenuOpen(false)}
              className="border-t border-border py-3 text-sm font-semibold text-primary"
            >
              Staff portal
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
