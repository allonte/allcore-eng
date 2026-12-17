import { Mail, Menu, MessageCircle, Moon, Sun, X } from "lucide-react";
import { useEffect, useState, type MouseEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import BrandLogo from "@/components/BrandLogo";
import { contact } from "@/lib/contact";

const navLinks = [
  { href: "/#services", label: "Services" },
  { href: "/#work", label: "Our work" },
  { href: "/#company", label: "Company" },
  { href: "/#contact", label: "Contact" },
];

const portalHref = "/internal";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";
  const { resolvedTheme, setTheme } = useTheme();
  const isDarkMode = resolvedTheme === "dark";
  const isAtHomeTop = isHome && !isScrolled;
  const handleHashLinkClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (location.pathname === "/" && location.hash === href.slice(1)) {
      event.preventDefault();
      const targetId = href.slice(href.indexOf("#") + 1);
      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isHome ? "-mb-16" : ""} ${isAtHomeTop
      ? "border-b border-transparent bg-transparent text-white shadow-none"
      : "border-b border-border/80 bg-background/90 text-foreground shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-brand-midnight/90"}`}>
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <div className={isHome
          ? "absolute left-0 top-1/2 z-10 -translate-y-1/2 md:left-1/2 md:-translate-x-1/2"
          : "flex shrink-0 items-center"}
        >
          <BrandLogo className="h-8 w-auto object-contain md:h-10" onDarkBackground={isAtHomeTop || isDarkMode} />
        </div>

        <nav className={`hidden items-center gap-6 md:flex lg:gap-8 ${isHome ? "mr-auto" : ""}`} aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={(event) => handleHashLinkClick(event, link.href)}
              className={isAtHomeTop
                ? "text-sm text-white/85 transition-colors hover:text-brand-aqua"
                : "text-sm text-muted-foreground transition-colors hover:text-primary"}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button asChild variant="ghost" className={isHome
            ? `rounded-full px-3 text-xs ${isAtHomeTop ? "text-white/85 hover:bg-white/10 hover:text-white" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`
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
          <a href={contact.emailHref} className={isAtHomeTop
            ? "grid size-10 place-items-center rounded-full border border-white/30 text-white/90 transition-colors hover:border-brand-aqua hover:text-brand-aqua"
            : "grid size-10 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:text-primary"}
            aria-label={`Email codalink at ${contact.email}`}
          >
            <Mail aria-hidden="true" className="size-4" />
          </a>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className={isAtHomeTop ? "rounded-full text-white/90 hover:bg-white/10 hover:text-brand-aqua" : "rounded-full text-muted-foreground hover:text-primary"}
            onClick={() => setTheme(isDarkMode ? "light" : "dark")}
            aria-label={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
            title={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
          >
            {isDarkMode ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
          </Button>
        </div>

        <div className="ml-auto flex items-center gap-1 md:hidden">
          <Button asChild variant="ghost" size="icon" className={isAtHomeTop ? "rounded-full text-white hover:bg-white/10 hover:text-brand-aqua" : "rounded-full text-muted-foreground"} title="WhatsApp codalink">
            <a href={contact.whatsappHref} target="_blank" rel="noreferrer" aria-label="Message codalink on WhatsApp">
              <MessageCircle aria-hidden="true" />
            </a>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className={isAtHomeTop ? "rounded-full text-white hover:bg-white/10 hover:text-brand-aqua" : "rounded-full text-muted-foreground"}
            onClick={() => setTheme(isDarkMode ? "light" : "dark")}
            aria-label={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
            title={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
          >
            {isDarkMode ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className={isAtHomeTop ? "rounded-full text-white hover:bg-white/10 hover:text-brand-aqua" : "rounded-full text-muted-foreground"}
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <nav className={isAtHomeTop
          ? "border-t border-white/10 bg-brand-midnight px-5 py-4 text-white sm:px-8 md:hidden"
          : "border-t border-border bg-background px-5 py-4 text-foreground dark:border-white/10 dark:bg-brand-midnight dark:text-white sm:px-8 md:hidden"}
          aria-label="Mobile navigation"
        >
          <div className="mx-auto flex max-w-7xl flex-col items-end gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={(event) => {
                  setMenuOpen(false);
                  handleHashLinkClick(event, link.href);
                }}
                className={isAtHomeTop
                  ? "w-full py-3 text-right text-sm text-white/80 hover:text-brand-aqua"
                  : "w-full py-3 text-right text-sm text-foreground dark:text-white/80 dark:hover:text-brand-aqua"}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to={portalHref}
              onClick={() => setMenuOpen(false)}
              className={isAtHomeTop
                ? "w-full border-t border-white/10 py-3 text-right text-sm font-semibold text-brand-aqua"
                : "w-full border-t border-border py-3 text-right text-sm font-semibold text-primary dark:border-white/10"}
            >
              Staff portal
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
