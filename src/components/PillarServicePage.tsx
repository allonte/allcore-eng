import { ArrowRight, ArrowUpRight } from "lucide-react";
import { contact } from "@/lib/contact";

type PillarServicePageProps = {
  title: string;
  eyebrow: string;
  description: string;
  number: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  accent: "aqua" | "amber";
};

export default function PillarServicePage({ title, eyebrow, description, number, image, imageAlt, imagePosition = "object-center", accent }: PillarServicePageProps) {
  const accentClass = accent === "amber" ? "text-brand-amber" : "text-brand-aqua";

  return (
    <div className="bg-white text-brand-navy dark:bg-brand-midnight dark:text-white">
      <section className="border-b border-brand-navy/10 dark:border-white/10">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 sm:py-20 md:grid-cols-2 md:items-center lg:gap-16 lg:px-10 lg:py-24">
          <div>
            <p className={`text-xs font-semibold uppercase tracking-[0.24em] ${accentClass}`}>{eyebrow} · codalink / {number}</p>
            <h1 className="mt-5 text-5xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-6xl lg:text-7xl">{title}</h1>
            <p className="mt-6 max-w-xl text-xl leading-8 text-muted-foreground dark:text-white/65">{description}</p>
            <a href={contact.emailHref} className="mt-8 inline-flex items-center gap-3 font-semibold text-brand-teal transition-colors hover:text-brand-amber dark:text-brand-aqua">
              Discuss your project <ArrowRight aria-hidden="true" className="size-5" />
            </a>
          </div>

          <figure className="relative aspect-[1.1] overflow-hidden rounded-[2rem] border border-brand-navy/10 bg-brand-panel shadow-xl shadow-brand-navy/10 dark:border-white/10">
            <img src={image} alt={imageAlt} className={`size-full object-cover ${imagePosition}`} fetchPriority="high" />
          </figure>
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
