import { ArrowDownRight, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import automationImage from "@/assets/allcore/automation.jpg";
import digitalImage from "@/assets/allcore/digital.jpg";
import energyImage from "@/assets/allcore/energy.jpg";
import heroImage from "@/assets/allcore/hero.jpg";
import securityImage from "@/assets/allcore/security.jpg";

const services = [
  {
    number: "01",
    name: "ALLCORE Digital",
    description: "Software & systems development",
    image: digitalImage,
    alt: "Engineer integrating software with an electronic controller",
  },
  {
    number: "02",
    name: "ALLCORE Security",
    description: "CCTV & surveillance systems",
    image: securityImage,
    alt: "Installer positioning a CCTV camera in a commercial space",
  },
  {
    number: "03",
    name: "ALLCORE Automation",
    description: "Gate automation & access control",
    image: automationImage,
    alt: "Technician commissioning a motorized sliding gate",
  },
  {
    number: "04",
    name: "ALLCORE Energy",
    description: "Solar & electrical installations",
    image: energyImage,
    alt: "Electrician commissioning a solar inverter and switchboard",
  },
];

export default function Index() {
  return (
    <>
      <section className="relative isolate flex h-[68svh] min-h-[360px] max-h-[760px] items-end overflow-hidden bg-foreground">
        <img
          src={heroImage}
          alt="Field engineer reviewing a commercial rooftop solar installation"
          className="absolute inset-0 size-full object-cover object-[center_45%]"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-foreground/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/25 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-10 sm:px-8 sm:pb-14 md:pb-16 lg:px-10">
          <p className="mb-3 font-mono text-xs uppercase text-primary-foreground/80 sm:text-sm">
            ALLCORE ENGINEERING LTD
          </p>
          <h1 className="text-5xl font-bold leading-none text-primary-foreground sm:text-6xl md:text-8xl">
            ALLCORE
          </h1>
          <p className="mt-4 font-mono text-xs uppercase text-primary-foreground sm:text-sm">
            INNOVATION · INTEGRATION · ENGINEERING
          </p>
          <p className="mt-4 max-w-xl text-base text-primary-foreground/90 sm:text-lg">
            Connected solutions for software, security, access and energy.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              asChild
              size="lg"
              className="rounded-none bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <a href="#services">
                Explore services <ArrowDownRight aria-hidden="true" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-none border-primary-foreground/70 bg-background/5 text-primary-foreground hover:bg-background/15 hover:text-primary-foreground"
            >
              <a href="#contact">Contact ALLCORE</a>
            </Button>
          </div>
        </div>
      </section>

      <section id="services" className="scroll-mt-20 bg-background py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase text-primary">Our services</p>
              <h2 className="mt-2 text-3xl font-semibold text-foreground sm:text-4xl">
                Four disciplines. One company.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted-foreground sm:text-base">
              Integrated engineering across digital systems, security, automation and energy.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <article key={service.name} className="group overflow-hidden border border-border bg-card">
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex min-h-32 items-start justify-between gap-3 p-4 sm:p-5">
                  <div>
                    <p className="font-mono text-xs text-accent">{service.number}</p>
                    <h3 className="mt-2 text-lg font-semibold text-foreground">{service.name}</h3>
                    <p className="mt-1 text-sm leading-5 text-muted-foreground">{service.description}</p>
                  </div>
                  <ArrowRight className="mt-1 size-4 shrink-0 text-primary transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="company" className="scroll-mt-20 bg-secondary py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 md:grid-cols-[0.8fr_1.2fr] md:items-center lg:px-10">
          <div>
            <p className="font-mono text-xs uppercase text-primary">ALLCORE Engineering Ltd</p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
              Innovation. Integration. Engineering.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            ALLCORE brings together software and systems development, CCTV and surveillance,
            gate automation and access control, and solar and electrical installations.
          </p>
        </div>
      </section>

      <section id="contact" className="scroll-mt-20 bg-primary py-14 text-primary-foreground sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase text-primary-foreground/75">Contact ALLCORE</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Talk to us about your next project.</h2>
            <p className="mt-3 text-base leading-6 text-primary-foreground/80">
              Call to discuss software, security, access control, solar or electrical installations.
            </p>
          </div>
          <Button
            asChild
            size="lg"
            className="w-fit rounded-none bg-accent text-accent-foreground hover:bg-accent/90"
          >
            <a href="tel:0742145267" aria-label="Call ALLCORE at 0742145267">
              0742145267 <ArrowRight aria-hidden="true" />
            </a>
          </Button>
        </div>
      </section>
    </>
  );
}