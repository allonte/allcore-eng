import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { contact } from "@/lib/contact";

export default function BusinessManagementSystems() {
  return (
    <>
      <section className="overflow-hidden bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:px-10 lg:py-24">
          <div>
            <Link to="/services/software-solutions" className="inline-flex items-center gap-2 text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground">
              <ArrowLeft aria-hidden="true" className="size-4" /> Software solutions
            </Link>
            <p className="mt-12 font-mono text-xs uppercase tracking-[0.18em] text-primary-foreground/65">01 / Business systems</p>
            <h1 className="mt-5 max-w-2xl text-5xl font-semibold leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
              Business<br />Management<br /><span className="text-accent">Systems</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-primary-foreground/80">
              Systems designed around your organization's unique needs. Digitize and connect your operations with software shaped around the way you work.
            </p>
            <a href={contact.emailHref} className="mt-8 inline-flex items-center gap-3 font-semibold text-primary-foreground hover:text-accent">
              Discuss your project <ArrowRight aria-hidden="true" className="size-5" />
            </a>
          </div>

          <div className="relative mx-auto w-full max-w-lg py-6">
            <div className="absolute inset-5 rotate-3 border border-primary-foreground/20" />
            <div className="relative border border-primary-foreground/25 bg-primary-foreground/[0.06] p-5 backdrop-blur-sm sm:p-7">
              <div className="flex items-center justify-between border-b border-primary-foreground/20 pb-4">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-primary-foreground/65">Your organisation</span>
                <span className="size-2 rounded-full bg-accent" />
              </div>
              <div className="space-y-3 py-5">
                {[
                  ["01", "Your needs", "w-4/5"],
                  ["02", "Your systems", "w-3/5"],
                  ["03", "Your operations", "w-2/3"],
                ].map(([number, label, width]) => (
                  <div key={number} className="flex items-center gap-4 border border-primary-foreground/15 bg-primary-foreground/[0.04] p-4">
                    <span className="font-mono text-xs text-accent">{number}</span>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{label}</p>
                      <div className="mt-2 h-1 bg-primary-foreground/15"><div className={`h-full ${width} bg-accent/80`} /></div>
                    </div>
                    <ArrowUpRight aria-hidden="true" className="size-4 text-primary-foreground/45" />
                  </div>
                ))}
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary-foreground/50">Made to fit your way of working</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background py-12 sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">Share the details of the system you have in mind, and we can shape the next step around your requirements.</p>
          <Link to="/services/crm-erp-platforms" className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary hover:text-accent">Next service <ArrowRight aria-hidden="true" className="size-4" /></Link>
        </div>
      </section>
    </>
  );
}
