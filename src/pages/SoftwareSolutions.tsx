import { ArrowRight, ArrowUpRight, Blocks, BriefcaseBusiness, PanelsTopLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { contact } from "@/lib/contact";
import businessSystemsImage from "@/assets/codalink/software-development-setup.webp";
import crmErpImage from "@/assets/codalink/software-development-workstation.webp";
import internalToolsImage from "@/assets/codalink/software-development-code.webp";

const services = [
  {
    number: "01",
    title: "Business Management Systems",
    description: "Systems designed around your organization's unique needs.",
    href: "/services/business-management-systems",
    icon: BriefcaseBusiness,
    image: businessSystemsImage,
    imageAlt: "Software development setup with code on screens",
  },
  {
    number: "02",
    title: "CRM & ERP Platforms",
    description: "Customer and business platforms, connected to your operations.",
    href: "/services/crm-erp-platforms",
    icon: Blocks,
    image: crmErpImage,
    imageAlt: "Developer workstation displaying source code",
  },
  {
    number: "03",
    title: "Internal Tools & Portals",
    description: "Internal tools, customer portals, and integrations.",
    href: "/services/internal-tools-portals",
    icon: PanelsTopLeft,
    image: internalToolsImage,
    imageAlt: "Computer screens used for software development",
  },
];

export default function SoftwareSolutions() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-secondary">
        <div className="pointer-events-none absolute -right-20 -top-32 size-[30rem] rounded-full border border-primary/10 sm:right-0" />
        <div className="pointer-events-none absolute -right-4 -top-16 size-[22rem] rounded-full border border-primary/10 sm:right-16" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1fr_0.75fr] lg:items-end lg:px-10 lg:py-28">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Pillar 1 · codalink</p>
            <h1 className="mt-5 max-w-3xl text-5xl font-semibold leading-[0.98] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Software<br className="hidden sm:block" /> Solutions
            </h1>
            <p className="mt-5 max-w-xl text-xl font-medium leading-8 text-primary sm:text-2xl">
              Digitize and connect your operations.
            </p>
          </div>
          <div className="max-w-xl lg:justify-self-end">
            <p className="text-lg leading-8 text-muted-foreground sm:text-xl sm:leading-9">
              Systems designed around your organization's unique needs: management systems,
              business platforms, customer portals, CRM, ERP, and integrations.
            </p>
            <a href={contact.emailHref} className="mt-7 inline-flex items-center gap-3 font-semibold text-primary transition-colors hover:text-accent">
              Discuss your project <ArrowRight aria-hidden="true" className="size-5" />
            </a>
          </div>
        </div>
      </section>

      <section className="bg-background py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:mb-10 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">Explore the services</p>
              <h2 className="mt-2 max-w-2xl text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                A system for the way you work.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-muted-foreground">
              Explore each service and find the right starting point for your organization.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {services.map(({ number, title, description, href, icon: Icon, image, imageAlt }) => (
              <Link
                key={href}
                to={href}
                className="group overflow-hidden rounded-3xl border border-border bg-card transition-colors hover:border-primary/50 hover:bg-secondary"
              >
                <figure className="aspect-[1.3] overflow-hidden bg-brand-midnight">
                  <img src={image} alt={imageAlt} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                </figure>
                <div className="flex min-h-64 flex-col justify-between p-6 sm:p-7">
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-xs text-accent">{number} / SOFTWARE</span>
                    <Icon aria-hidden="true" className="size-5 text-primary" />
                  </div>
                  <div className="mt-8">
                    <h3 className="max-w-xs text-2xl font-semibold leading-tight text-foreground">{title}</h3>
                    <p className="mt-3 max-w-sm leading-6 text-muted-foreground">{description}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                      View service <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-foreground px-5 py-12 text-background sm:px-8 sm:py-16 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-background/60">Your problems, our engineering.</p>
            <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">Tell us what you need to connect.</h2>
          </div>
          <a href={contact.whatsappHref} target="_blank" rel="noreferrer" className="inline-flex w-fit items-center gap-3 border border-background/30 px-5 py-3 text-sm font-semibold transition-colors hover:border-accent hover:text-accent">
            Start a WhatsApp conversation <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </section>
    </>
  );
}
