import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import automationImage from "@/assets/codalink/automation-gate.webp";
import cctvImage from "@/assets/codalink/cctv-surveillance.webp";
import solarImage from "@/assets/codalink/solar-panel-array.jpeg";
import softwareSetupImage from "@/assets/codalink/software-development-setup.webp";
import softwareWorkstationImage from "@/assets/codalink/software-development-workstation.webp";
import softwareCodeImage from "@/assets/codalink/software-development-code.webp";

const services = [
  {
    number: "01",
    name: "Software solutions",
    description: "Business platforms, portals and integrations",
    href: "/services/software-solutions",
    visual: "software",
  },
  {
    number: "02",
    name: "CCTV & surveillance",
    description: "CCTV & surveillance systems",
    href: "/services/security-solutions",
    visual: "security",
  },
  {
    number: "03",
    name: "Automation",
    description: "Gate automation & access control",
    href: "/services/automation-solutions",
    visual: "automation",
  },
  {
    number: "04",
    name: "Energy",
    description: "Solar & electrical installations",
    href: "/services/solar-solutions",
    visual: "energy",
  },
] as const;

function ServiceArtwork({ service }: { service: (typeof services)[number] }) {
  if (service.visual === "software") {
    return (
      <div className="absolute inset-0 grid grid-cols-[1.15fr_0.85fr] gap-1 bg-brand-midnight">
        <img
          src={softwareSetupImage}
          alt="Software development setup with code on screens"
          loading="lazy"
          className="size-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div className="grid min-h-0 grid-rows-2 gap-1 overflow-hidden">
          <img
            src={softwareWorkstationImage}
            alt="Developer workstation displaying source code"
            loading="lazy"
            className="size-full min-h-0 object-cover object-center"
          />
          <img
            src={softwareCodeImage}
            alt="Computer screens used for software development"
            loading="lazy"
            className="size-full min-h-0 object-cover object-center"
          />
        </div>
      </div>
    );
  }

  const photo = {
    security: { src: cctvImage, alt: "Two CCTV cameras mounted on a security pole", position: "object-[center_28%]" },
    automation: { src: automationImage, alt: "Sliding gate with an automatic gate motor", position: "object-[center_60%]" },
    energy: { src: solarImage, alt: "Solar panels installed across a rooftop", position: "object-center" },
  }[service.visual];

  if (service.visual === "energy") {
    return (
      <img
        src={photo.src}
        alt={photo.alt}
        loading="lazy"
        className={`absolute inset-0 size-full object-cover ${photo.position} transition-transform duration-700 group-hover:scale-[1.03]`}
      />
    );
  }

  return (
    <img
      src={photo.src}
      alt={photo.alt}
      loading="lazy"
      className={`absolute inset-0 size-full object-cover ${photo.position} transition-transform duration-700 group-hover:scale-[1.03]`}
    />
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
