import { contact } from "@/lib/contact";
import { Link } from "react-router-dom";
import BrandLogo from "@/components/BrandLogo";

export default function Footer() {
  return (
    <footer className="bg-foreground px-5 py-12 text-background sm:px-8 sm:py-16 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-[1.4fr_0.8fr_1fr]">
          <div>
            <div className="w-fit bg-white px-3 py-2">
              <BrandLogo className="h-12 w-auto object-contain" />
            </div>
            <p className="mt-4 font-mono text-xs text-background/75">
              Your problems, our engineering.
            </p>
          </div>

          <div className="flex flex-col items-start gap-3">
            <p className="font-mono text-xs uppercase text-background/55">Explore</p>
            <Link to="/services/software-solutions" className="text-sm text-background/85 transition-colors hover:text-accent">Services</Link>
            <Link to="/#work" className="text-sm text-background/85 transition-colors hover:text-accent">Our work</Link>
            <Link to="/#company" className="text-sm text-background/85 transition-colors hover:text-accent">Company</Link>
            <Link to="/#contact" className="text-sm text-background/85 transition-colors hover:text-accent">Contact</Link>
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
