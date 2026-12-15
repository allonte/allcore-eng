import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { contact } from "@/lib/contact";

export default function CrmErpPlatforms() {
  return (
    <>
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-8 sm:px-8 sm:pb-20 sm:pt-10 lg:px-10">
          <Link to="/services/software-solutions" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
            <ArrowLeft aria-hidden="true" className="size-4" /> All software solutions
          </Link>
          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">02 / Connected platforms</p>
              <h1 className="mt-5 text-5xl font-semibold leading-[0.98] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                CRM <span className="text-primary">&</span><br />ERP Platforms
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
                CRM and ERP platforms designed around your organization's needs, with integrations that connect your operations.
              </p>
              <a href={contact.emailHref} className="mt-8 inline-flex items-center gap-3 font-semibold text-primary transition-colors hover:text-accent">
                Discuss your project <ArrowRight aria-hidden="true" className="size-5" />
              </a>
            </div>

            <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden bg-secondary p-6 sm:min-h-[440px] sm:p-10">
              <div className="absolute inset-0 opacity-50" style={{ backgroundImage: "linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px)", backgroundSize: "42px 42px" }} />
              <div className="relative grid w-full max-w-md grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-5">
                <div className="border border-border bg-background p-4 shadow-sm sm:p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">Customer platform</p>
                  <p className="mt-3 text-2xl font-semibold text-foreground">CRM</p>
                </div>
                <div className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground sm:size-14">
                  <ArrowRight aria-hidden="true" className="size-5" />
                </div>
                <div className="border border-border bg-background p-4 shadow-sm sm:p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">Business platform</p>
                  <p className="mt-3 text-2xl font-semibold text-foreground">ERP</p>
                </div>
                <div className="col-span-3 mx-auto grid size-10 place-items-center rounded-full border border-primary/30 bg-background text-primary">
                  <ArrowDown aria-hidden="true" className="size-4" />
                </div>
                <div className="col-span-3 border border-primary/20 bg-primary px-5 py-4 text-center text-primary-foreground sm:px-7">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary-foreground/70">Designed for your organisation</p>
                  <p className="mt-1 font-semibold">Connected operations</p>
                </div>
              </div>
              <span className="absolute bottom-4 right-4 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">codalink / 02</span>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary px-5 py-10 sm:px-8 sm:py-12 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-primary">Your problems, our engineering.</p>
            <h2 className="mt-2 text-2xl font-semibold text-foreground">Tell us how your platforms should work together.</h2>
          </div>
          <a href={contact.whatsappHref} target="_blank" rel="noreferrer" className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary hover:text-accent">
            Message us on WhatsApp <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </section>
    </>
  );
}
