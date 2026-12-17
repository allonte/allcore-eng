import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Mail,
  PanelsTopLeft,
  Phone,
  ShieldCheck,
  Sun,
  Workflow,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import batteryImage from "@/assets/codalink/battery-storage-installation.jpeg";
import footwearImage from "@/assets/codalink/site-footwear.jpeg";
import gloveImage from "@/assets/codalink/site-glove-work.jpeg";
import heroImage from "@/assets/codalink/rooftop-technician.jpeg";
import mountingImage from "@/assets/codalink/mounting-structure.jpeg";
import solarImage from "@/assets/codalink/solar-panel-array.jpeg";
import { contact } from "@/lib/contact";

const services = [
  {
    number: "01",
    name: "Software solutions",
    description: "Business platforms, portals and integrations",
    href: "/services/software-solutions",
    icon: PanelsTopLeft,
    iconColor: "text-brand-aqua",
  },
  {
    number: "02",
    name: "Security",
    description: "CCTV & surveillance systems",
    icon: ShieldCheck,
    iconColor: "text-brand-amber",
  },
  {
    number: "03",
    name: "Automation",
    description: "Gate automation & access control",
    icon: Workflow,
    iconColor: "text-brand-aqua",
  },
  {
    number: "04",
    name: "Energy",
    description: "Solar & electrical installations",
    href: "/services/solar-solutions",
    icon: Sun,
    iconColor: "text-brand-amber",
  },
];

const projectPhotos = [
  { image: solarImage, alt: "Solar panels installed across a rooftop", title: "Solar installation", className: "lg:col-span-7 lg:row-span-2" },
  { image: batteryImage, alt: "Technician working beside a battery storage system", title: "Battery storage", className: "lg:col-span-5" },
  { image: mountingImage, alt: "Metal support structure set into the ground", title: "Mounting structure", className: "lg:col-span-5" },
  { image: gloveImage, alt: "Gloved hand at an active work site", title: "On-site work", className: "lg:col-span-6" },
  { image: footwearImage, alt: "Work boots at an installation site", title: "Field work", className: "lg:col-span-6" },
];

export default function Index() {
  return (
    <main className="overflow-hidden bg-background text-foreground dark:bg-brand-midnight dark:text-white">
      <section className="relative isolate flex min-h-[680px] h-[92svh] max-h-[980px] items-end overflow-hidden bg-brand-midnight">
        <img
          src={heroImage}
          alt="Field engineer working on a rooftop solar installation"
          className="absolute inset-0 size-full object-cover object-[62%_center]"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-brand-midnight/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-midnight/95 via-brand-midnight/65 to-brand-midnight/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-midnight/80 via-transparent to-brand-midnight/25" />

        <div className="pointer-events-none absolute right-[8%] top-[30%] hidden items-center gap-3 rounded-full border border-white/20 bg-brand-midnight/40 p-3 shadow-2xl backdrop-blur-md sm:flex">
          <span className="grid size-11 place-items-center rounded-full bg-brand-aqua/15 text-brand-aqua"><Sun className="size-5" aria-hidden="true" /></span>
          <span className="grid size-11 place-items-center rounded-full bg-brand-amber/15 text-brand-amber"><Code2 className="size-5" aria-hidden="true" /></span>
          <span className="grid size-11 place-items-center rounded-full bg-brand-aqua/15 text-brand-aqua"><ShieldCheck className="size-5" aria-hidden="true" /></span>
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-5 pb-14 pt-28 sm:px-8 sm:pb-20 md:pb-24 lg:px-10">
          <div className="max-w-4xl">
            <p className="mb-5 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-brand-aqua sm:text-sm">
              <span className="h-px w-8 bg-brand-aqua" />codalink engineering
            </p>
            <h1 className="text-[clamp(4rem,12vw,9.5rem)] font-bold leading-[0.82] tracking-[-0.085em] text-white">
              <span className="text-white">Coda</span><span className="text-brand-aqua">Link</span>
            </h1>
            <p className="mt-7 max-w-xl text-xl font-medium tracking-[-0.025em] text-white sm:text-2xl md:text-3xl">
              Your problems, our engineering.
            </p>
            <p className="mt-4 max-w-lg text-base leading-7 text-white/75 sm:text-lg">
              Connected solutions for software, security, access and energy.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 rounded-full bg-brand-amber px-6 text-brand-navy shadow-lg shadow-black/15 hover:bg-brand-amber/90">
                <a href="#services">Explore services <ArrowDownRight aria-hidden="true" /></a>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-12 rounded-full border-white/35 bg-white/5 px-6 text-white backdrop-blur-sm hover:border-brand-aqua hover:bg-white/10 hover:text-white">
                <a href="#contact">Contact codalink</a>
              </Button>
            </div>
          </div>
          <a href="#services" className="absolute bottom-8 right-10 hidden items-center gap-3 text-xs uppercase tracking-[0.2em] text-white/65 transition-colors hover:text-brand-aqua lg:inline-flex">
            Our services <span className="grid size-9 place-items-center rounded-full border border-white/25"><ArrowDownRight className="size-4" aria-hidden="true" /></span>
          </a>
        </div>
      </section>

      <section id="services" className="scroll-mt-16 border-t border-border bg-white py-20 sm:py-28 dark:border-white/10 dark:bg-brand-midnight">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-aqua">Our services</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.045em] text-foreground sm:text-5xl dark:text-white">Four disciplines. One company.</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-white/60 sm:text-base">
              <span className="text-muted-foreground dark:text-white/60">Integrated engineering across digital systems, security, automation and energy.</span>
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => {
              const Icon = service.icon;
              const content = (
                <>
                  <div className="flex items-start justify-between">
                    <span className={`grid size-12 place-items-center rounded-2xl bg-primary/10 ${service.iconColor} dark:bg-white/[0.06]`}>
                      <Icon className="size-5" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs tracking-wider text-muted-foreground dark:text-white/35">{service.number}</span>
                  </div>
                  <div className="mt-9 flex items-end justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold tracking-[-0.025em] text-foreground dark:text-white">{service.name}</h3>
                      <p className="mt-2 text-sm leading-5 text-muted-foreground dark:text-white/55">{service.description}</p>
                    </div>
                    <ArrowUpRight className={`mb-1 size-4 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 ${service.iconColor}`} aria-hidden="true" />
                  </div>
                </>
              );

              return service.href ? (
                <Link key={service.name} to={service.href} className="group min-h-[208px] rounded-3xl border border-border bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-brand-navy/10 dark:border-white/10 dark:bg-gradient-to-br dark:from-brand-panel dark:to-brand-midnight dark:hover:border-brand-aqua/40 dark:hover:shadow-black/20 sm:p-6">
                  {content}
                </Link>
              ) : (
                <article key={service.name} className="group min-h-[208px] rounded-3xl border border-border bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-brand-navy/10 dark:border-white/10 dark:bg-gradient-to-br dark:from-brand-panel dark:to-brand-midnight dark:hover:border-white/20 sm:p-6">
                  {content}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="work" className="scroll-mt-16 border-y border-border bg-secondary/55 py-20 sm:py-28 dark:border-white/10 dark:bg-brand-panel/60">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-aqua">From the field</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.045em] text-foreground sm:text-5xl dark:text-white">Our work</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-white/60 sm:text-base">
              <span className="text-muted-foreground dark:text-white/60">A look at installation work and equipment on site.</span>
            </p>
          </div>

          <div className="grid auto-rows-[230px] grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[250px] lg:grid-cols-12">
            {projectPhotos.map((photo) => (
              <article key={photo.title} className={`group relative isolate overflow-hidden rounded-3xl border border-border bg-brand-midnight shadow-sm dark:border-white/10 ${photo.className}`}>
                <img src={photo.image} alt={photo.alt} loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-midnight/90 via-brand-midnight/5 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 sm:p-6">
                  <h3 className="text-base font-semibold text-white sm:text-lg">{photo.title}</h3>
                  <span className="grid size-9 place-items-center rounded-full border border-white/30 bg-brand-midnight/25 text-white backdrop-blur-sm transition-colors group-hover:border-brand-aqua group-hover:text-brand-aqua"><ArrowUpRight className="size-4" aria-hidden="true" /></span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="company" className="scroll-mt-16 bg-white py-20 sm:py-28 dark:bg-brand-midnight">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-[0.85fr_1.15fr] md:items-center lg:gap-16 lg:px-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-aqua">codalink engineering</p>
            <h2 className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.05em] text-foreground sm:text-5xl dark:text-white">
              Your problems, our engineering.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8">
              <span className="text-muted-foreground dark:text-white/65">codalink brings together software and systems development, CCTV and surveillance,
              gate automation and access control, and solar and electrical installations.</span>
            </p>
          </div>
          <div className="group relative aspect-[1.18] overflow-hidden rounded-[2rem] border border-border bg-brand-panel shadow-xl shadow-brand-navy/10 dark:border-white/10">
            <img src={heroImage} alt="Field engineer working on a rooftop solar installation" loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-midnight/35 to-transparent" />
            <span className="absolute bottom-5 right-5 grid size-12 place-items-center rounded-full border border-white/30 bg-brand-midnight/30 text-white backdrop-blur"><Sun className="size-5 text-brand-amber" aria-hidden="true" /></span>
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-16 bg-white px-5 pb-20 sm:px-8 sm:pb-28 dark:bg-brand-midnight lg:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-border bg-gradient-to-br from-primary/15 via-white to-white px-6 py-10 shadow-xl shadow-brand-navy/10 dark:border-white/10 dark:from-brand-teal/40 dark:via-brand-panel dark:to-brand-panel sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <div className="pointer-events-none absolute -right-16 -top-24 size-72 rounded-full border border-border/80 dark:border-white/10 sm:size-96" />
          <div className="pointer-events-none absolute -right-4 -top-12 size-52 rounded-full border border-border/80 dark:border-white/10 sm:size-72" />
          <div className="relative flex flex-col gap-9 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-aqua">Contact codalink</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.045em] text-foreground sm:text-5xl dark:text-white">Talk to us about your next project.</h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-white/65 sm:text-lg">
                <span className="text-muted-foreground dark:text-white/65">Reach out to discuss software, security, access control, solar or electrical installations.</span>
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-start gap-5">
              <Button asChild size="lg" className="h-12 w-fit rounded-full bg-brand-amber px-6 text-brand-navy hover:bg-brand-amber/90">
                <a href={contact.whatsappHref} target="_blank" rel="noreferrer" aria-label="Message codalink on WhatsApp">
                  WhatsApp us <ArrowRight aria-hidden="true" />
                </a>
              </Button>
              <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground dark:text-white/80">
                <a href={contact.emailHref} className="inline-flex items-center gap-2 transition-colors hover:text-primary dark:hover:text-brand-aqua"><Mail aria-hidden="true" className="size-4" />{contact.email}</a>
                <a href={contact.phoneHref} className="inline-flex items-center gap-2 transition-colors hover:text-primary dark:hover:text-brand-aqua"><Phone aria-hidden="true" className="size-4" />{contact.phone}</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
