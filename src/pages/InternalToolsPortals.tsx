import { ArrowLeft, ArrowRight, ArrowUpRight, CircleUserRound, LayoutDashboard, PanelTop } from "lucide-react";
import { Link } from "react-router-dom";
import { contact } from "@/lib/contact";

export default function InternalToolsPortals() {
  return (
    <>
      <section className="bg-[#f6f3ec]">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-10 lg:py-24">
          <div>
            <Link to="/services/software-solutions" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
              <ArrowLeft aria-hidden="true" className="size-4" /> Software solutions
            </Link>
            <p className="mt-12 font-mono text-xs uppercase tracking-[0.18em] text-primary">03 / Tools & access</p>
            <h1 className="mt-5 max-w-xl text-5xl font-semibold leading-[0.98] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Internal tools<br /><span className="text-primary">& portals</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-muted-foreground">
              Internal tools, customer portals, and integrations designed around your organization's unique needs.
            </p>
            <a href={contact.emailHref} className="mt-8 inline-flex items-center gap-3 font-semibold text-primary transition-colors hover:text-accent">
              Discuss your project <ArrowRight aria-hidden="true" className="size-5" />
            </a>
          </div>

          <div className="relative mx-auto w-full max-w-2xl">
            <div className="absolute -left-4 -top-4 size-full border border-primary/20 sm:-left-6 sm:-top-6" />
            <div className="relative border border-foreground/10 bg-background shadow-xl shadow-foreground/5">
              <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                <span className="size-2 rounded-full bg-accent" />
                <span className="size-2 rounded-full bg-primary/30" />
                <span className="size-2 rounded-full bg-primary/15" />
                <span className="ml-3 h-6 flex-1 bg-secondary" />
              </div>
              <div className="grid min-h-72 sm:min-h-80 sm:grid-cols-[0.72fr_1.28fr]">
                <div className="hidden border-r border-border bg-secondary/60 p-5 sm:block">
                  <div className="mb-7 flex items-center gap-2 text-sm font-semibold"><span className="grid size-7 place-items-center bg-primary text-xs text-primary-foreground">c</span> codalink</div>
                  <div className="space-y-3">
                    {["Overview", "Your workspace", "Resources", "Support"].map((item, index) => (
                      <div key={item} className={`h-8 px-2 py-2 text-[11px] ${index === 0 ? "bg-background font-medium text-primary" : "text-muted-foreground"}`}>{item}</div>
                    ))}
                  </div>
                </div>
                <div className="p-5 sm:p-7">
                  <div className="flex items-center justify-between">
                    <div><p className="text-xs text-muted-foreground">A clearer way to connect</p><p className="mt-1 text-lg font-semibold">Tools & portals</p></div>
                    <CircleUserRound aria-hidden="true" className="size-8 text-primary" />
                  </div>
                  <div className="mt-6 grid grid-cols-2 gap-3">
                    <div className="border border-border p-4"><LayoutDashboard aria-hidden="true" className="size-5 text-primary" /><p className="mt-4 text-xs font-semibold">Internal tools</p></div>
                    <div className="border border-border p-4"><PanelTop aria-hidden="true" className="size-5 text-accent" /><p className="mt-4 text-xs font-semibold">Customer portals</p></div>
                  </div>
                  <div className="mt-3 h-16 border border-border bg-secondary/70 p-3">
                    <div className="h-2 w-2/5 bg-primary/25" /><div className="mt-2 h-2 w-3/5 bg-primary/10" />
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-border px-4 py-3 text-[10px] text-muted-foreground">
                <span>Internal tools · Customer portals</span><ArrowUpRight aria-hidden="true" className="size-3" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background px-5 py-10 sm:px-8 sm:py-12 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">Have a portal or internal tool in mind? Share your requirements and we can discuss a solution tailored to your organisation.</p>
          <a href={contact.whatsappHref} target="_blank" rel="noreferrer" className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary hover:text-accent">Message us <ArrowUpRight aria-hidden="true" className="size-4" /></a>
        </div>
      </section>
    </>
  );
}
