import type { LucideIcon } from "lucide-react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { contact } from "@/lib/contact";

type PillarServicePageProps = {
  title: string;
  eyebrow: string;
  description: string;
  number: string;
  icon: LucideIcon;
  accent: "aqua" | "amber";
};

export default function PillarServicePage({ title, eyebrow, description, number, icon: Icon, accent }: PillarServicePageProps) {
  const accentClass = accent === "amber" ? "text-brand-amber" : "text-brand-aqua";
  const accentBorder = accent === "amber" ? "border-brand-amber/30" : "border-brand-aqua/30";

  return (
    <div className="bg-white text-brand-navy dark:bg-brand-midnight dark:text-white">
      <section className="border-b border-brand-navy/10 dark:border-white/10">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 sm:py-20 md:grid-cols-2 md:items-center lg:gap-16 lg:px-10 lg:py-24">
          <div>
            <p className={`text-xs font-semibold uppercase tracking-[0.24em] ${accentClass}`}>{eyebrow} · codalink</p>
            <h1 className="mt-5 text-5xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-6xl lg:text-7xl">{title}</h1>
            <p className="mt-6 max-w-xl text-xl leading-8 text-muted-foreground dark:text-white/65">{description}</p>
            <a href={contact.emailHref} className="mt-8 inline-flex items-center gap-3 font-semibold text-brand-teal transition-colors hover:text-brand-amber dark:text-brand-aqua">
              Discuss your project <ArrowRight aria-hidden="true" className="size-5" />
            </a>
          </div>

          <div className="relative isolate flex aspect-[1.1] items-center justify-center overflow-hidden rounded-[2rem] border border-brand-navy/10 bg-gradient-to-br from-brand-midnight via-[#11283b] to-brand-teal shadow-xl shadow-brand-navy/10 dark:border-white/10">
            <div aria-hidden="true" className="absolute -left-16 -top-16 size-64 rounded-full border border-white/10" />
            <div aria-hidden="true" className="absolute -left-4 -top-4 size-40 rounded-full border border-white/10" />
            <div aria-hidden="true" className="absolute -bottom-24 -right-12 size-72 rounded-full border border-white/10" />
            <span className={`relative grid size-36 place-items-center rounded-[2rem] border bg-brand-midnight/45 shadow-2xl shadow-black/25 backdrop-blur-sm sm:size-44 ${accentBorder} ${accentClass}`}>
              <Icon className="size-16 sm:size-20" strokeWidth={1.35} aria-hidden="true" />
            </span>
            <span aria-hidden="true" className="absolute -bottom-10 right-4 font-mono text-[10rem] font-semibold leading-none tracking-[-0.09em] text-white/[0.08] sm:-bottom-14 sm:right-7 sm:text-[13rem]">{number}</span>
            <span className="absolute right-5 top-5 grid size-10 place-items-center rounded-full border border-white/20 bg-brand-midnight/35 text-white/75 backdrop-blur-sm">
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </span>
          </div>
        </div>
      </section>

      <section className="bg-brand-panel/45 px-5 py-12 dark:bg-brand-panel/40 sm:px-8 sm:py-16 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-muted-foreground dark:text-white/55">Your problems, our engineering.</p>
            <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">Talk to us about {title.toLowerCase()}.</h2>
          </div>
          <a href={contact.whatsappHref} target="_blank" rel="noreferrer" className="inline-flex w-fit items-center gap-3 rounded-full bg-brand-amber px-5 py-3 text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-amber/90">
            WhatsApp codalink <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </section>

    </div>
  );
}
