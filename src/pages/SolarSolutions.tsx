import { ArrowRight, Check, Droplets, Leaf, Sun } from "lucide-react";
import offGridDiagram from "@/assets/codalink/off-grid-solar-diagram.png";
import solarWaterHeatingImage from "@/assets/codalink/solar-water-heating.jpg";
import { contact } from "@/lib/contact";

const benefits = [
  { icon: Sun, label: "Renewable energy" },
  { icon: Droplets, label: "Solar water heating" },
  { icon: Leaf, label: "A greener footprint" },
];

const offGridBenefits = [
  "Energy Independence with Off-Grid Solar.",
  "Reliable Power Anywhere, Anytime.",
  "Lower Energy Costs, No Grid Dependency.",
  "Environmentally Friendly Off-Grid Living.",
  "Sustainable Power in Remote Locations.",
];

export default function SolarSolutions() {
  return (
    <>
      <section className="border-b border-border bg-secondary/60 dark:border-white/10 dark:bg-brand-panel/50">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 sm:py-16 md:grid-cols-[0.9fr_1.1fr] md:items-center lg:gap-16 lg:px-10 lg:py-20">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Solar solutions · codalink</p>
            <h1 className="mt-5 max-w-xl text-4xl font-semibold leading-[0.98] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Solar water heating
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-7 text-muted-foreground sm:text-xl sm:leading-8">
              Harness the sun for consistent, eco-friendly hot water.
            </p>
            <a href="#water-heating" className="mt-7 inline-flex items-center gap-3 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
              Explore solar water heating <ArrowRight aria-hidden="true" className="size-4" />
            </a>
          </div>

          <figure className="group relative isolate aspect-[4/3] overflow-hidden rounded-3xl border border-border bg-muted shadow-xl shadow-brand-navy/10 dark:border-white/10 sm:aspect-[1.15]">
            <img
              src={solarWaterHeatingImage}
              alt="Codalink technician beside a rooftop solar water heating system"
              className="absolute inset-0 size-full object-cover object-[center_55%] transition-transform duration-700 group-hover:scale-[1.025]"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-midnight/45 via-transparent to-transparent" />
            <figcaption className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-brand-midnight/50 px-4 py-2 text-sm font-medium text-white backdrop-blur-md sm:bottom-6 sm:left-6">
              <Sun className="size-4 text-brand-amber" aria-hidden="true" /> Solar water heating
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="border-b border-border bg-background py-14 sm:py-20 dark:border-white/10">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 md:grid-cols-2 md:items-center lg:gap-12 lg:px-10">
          <figure className="overflow-hidden rounded-3xl border border-border bg-white p-3 shadow-xl shadow-brand-navy/10 dark:border-white/10 sm:p-5">
            <img
              src={offGridDiagram}
              alt="Diagram showing a home powered by rooftop solar panels and an off-grid system"
              className="h-auto w-full object-contain"
              loading="lazy"
            />
          </figure>
          <ul className="space-y-5 sm:space-y-6">
            {offGridBenefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-4">
                <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border border-emerald-600 text-emerald-700 dark:border-emerald-400 dark:text-emerald-400">
                  <Check aria-hidden="true" className="size-4" strokeWidth={2.5} />
                </span>
                <span className="text-lg font-semibold leading-7 text-foreground sm:text-xl">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="water-heating" className="scroll-mt-20 bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 md:grid-cols-[0.7fr_1.3fr] md:gap-16">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Solar water heating</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
                Comfort powered by the sun.
              </h2>
            </div>
            <div>
              <p className="text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                Introducing codalink’s solar water heating solution, harnessing the sun’s limitless energy to elevate your comfort and efficiency. Our state-of-the-art technology seamlessly integrates with your existing heating system, providing consistent, eco-friendly hot water for your space. Experience renewable energy, reduced utility costs, and a greener footprint with codalink’s solar water heating solution.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {benefits.map(({ icon: Icon, label }) => (
                  <div key={label} className="flex min-h-24 items-center gap-3 rounded-2xl border border-border bg-card px-4 py-4 dark:border-white/10">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary dark:bg-brand-aqua/10 dark:text-brand-aqua">
                      <Icon className="size-5" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span className="text-sm font-medium leading-5 text-foreground">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-foreground px-5 py-12 text-background sm:px-8 sm:py-16 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-background/60">Your problems, our engineering.</p>
            <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">Discuss solar water heating for your property.</h2>
          </div>
          <a href={contact.whatsappHref} target="_blank" rel="noreferrer" className="inline-flex w-fit items-center gap-3 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90">
            WhatsApp codalink <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </section>
    </>
  );
}
