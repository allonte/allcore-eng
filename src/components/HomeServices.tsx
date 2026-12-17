import {
  ArrowUpRight,
  Code2,
  PanelsTopLeft,
  ShieldCheck,
  Sun,
  Workflow,
} from "lucide-react";
import { Link } from "react-router-dom";
import solarImage from "@/assets/codalink/solar-panel-array.jpeg";

const services = [
  {
    number: "01",
    name: "Software solutions",
    description: "Business platforms, portals and integrations",
    href: "/services/software-solutions",
    icon: PanelsTopLeft,
    symbol: Code2,
    visual: "software",
  },
  {
    number: "02",
    name: "Security",
    description: "CCTV & surveillance systems",
    href: "/services/security-solutions",
    icon: ShieldCheck,
    visual: "security",
  },
  {
    number: "03",
    name: "Automation",
    description: "Gate automation & access control",
    href: "/services/automation-solutions",
    icon: Workflow,
    visual: "automation",
  },
  {
    number: "04",
    name: "Energy",
    description: "Solar & electrical installations",
    href: "/services/solar-solutions",
    icon: Sun,
    visual: "energy",
  },
] as const;

function ServiceArtwork({ service }: { service: (typeof services)[number] }) {
  if (service.visual === "energy") {
    return (
      <img
        src={solarImage}
        alt="Solar panels installed across a rooftop"
        loading="lazy"
        className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
      />
    );
  }

  const Icon = service.icon;
  const AccentIcon = "symbol" in service ? service.symbol : service.icon;
  const artStyle = {
    software: {
      surface: "from-brand-navy via-[#112a40] to-brand-teal/80",
      accent: "text-brand-aqua",
      tile: "border-brand-aqua/25 bg-brand-midnight/40",
    },
    security: {
      surface: "from-brand-midnight via-[#10263a] to-[#155c65]",
      accent: "text-brand-amber",
      tile: "border-brand-amber/25 bg-brand-midnight/40",
    },
    automation: {
      surface: "from-[#0b1b2b] via-[#133d4d] to-brand-teal",
      accent: "text-brand-aqua",
      tile: "border-brand-aqua/25 bg-brand-midnight/40",
    },
  }[service.visual];

  return (
    <div className={`absolute inset-0 grid place-items-center overflow-hidden bg-gradient-to-br ${artStyle.surface}`} aria-hidden="true">
      <div className="absolute -left-16 -top-16 size-64 rounded-full border border-white/10" />
      <div className="absolute -left-4 -top-4 size-40 rounded-full border border-white/10" />
      <div className="absolute -bottom-24 -right-12 size-72 rounded-full border border-white/10" />
      <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.16)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.16)_1px,transparent_1px)] [background-size:44px_44px]" />
      <div className="relative flex items-center gap-4 sm:gap-6">
        <span className={`grid size-24 place-items-center rounded-[1.75rem] border shadow-2xl shadow-black/20 backdrop-blur-sm sm:size-32 ${artStyle.tile} ${artStyle.accent}`}>
          <Icon className="size-11 sm:size-14" strokeWidth={1.4} />
        </span>
        <span className={`grid size-14 place-items-center rounded-2xl border shadow-xl backdrop-blur-sm sm:size-16 ${artStyle.tile} ${artStyle.accent}`}>
          <AccentIcon className="size-6 sm:size-7" strokeWidth={1.6} />
        </span>
      </div>
    </div>
  );
}

export default function HomeServices() {
  return (
    <section id="services" className="scroll-mt-16 border-t border-border bg-white py-20 dark:border-white/10 dark:bg-brand-midnight sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-teal dark:text-brand-aqua">Our services</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.045em] text-brand-navy dark:text-white sm:text-5xl">Four disciplines. One company.</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-muted-foreground dark:text-white/60 sm:text-base">
            Integrated engineering across digital systems, security, automation and energy.
          </p>
        </div>

        <div className="space-y-5 sm:space-y-7">
          {services.map((service, index) => (
            <Link
              key={service.name}
              to={service.href}
              className="group relative grid overflow-hidden rounded-[1.75rem] border border-brand-navy/15 bg-white transition-colors hover:border-brand-teal/50 hover:shadow-xl hover:shadow-brand-navy/5 dark:border-white/15 dark:bg-brand-panel dark:hover:border-brand-aqua/40 dark:hover:shadow-black/20 md:min-h-[390px] md:grid-cols-2 md:rounded-[2rem]"
            >
              <div className={`relative min-h-[250px] overflow-hidden bg-brand-midnight sm:min-h-[320px] md:min-h-[390px] ${index % 2 === 1 ? "md:order-2" : ""}`}>
                <ServiceArtwork service={service} />
              </div>
              <div className={`relative flex min-h-[290px] flex-col justify-center overflow-hidden px-6 py-8 sm:px-9 sm:py-10 md:min-h-[390px] md:px-10 lg:px-14 ${index % 2 === 1 ? "md:order-1" : ""}`}>
                <h3 className="relative z-10 max-w-xl text-3xl font-semibold leading-[1.05] tracking-[-0.05em] text-brand-navy dark:text-white sm:text-4xl lg:text-5xl">
                  {service.name}
                </h3>
                <p className="relative z-10 mt-5 max-w-xl text-base leading-7 text-muted-foreground dark:text-white/65 sm:text-lg sm:leading-8">
                  {service.description}
                </p>
                <span className="relative z-10 mt-8 inline-flex w-fit items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-teal transition-colors group-hover:text-brand-amber dark:text-brand-aqua dark:group-hover:text-brand-amber">
                  View service <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
                <span aria-hidden="true" className="pointer-events-none absolute -bottom-10 right-4 font-mono text-[9rem] font-semibold leading-none tracking-[-0.09em] text-brand-navy/[0.07] dark:text-white/[0.08] sm:-bottom-14 sm:right-7 sm:text-[12rem]">
                  {service.number}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
