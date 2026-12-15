export default function Footer() {
  return (
    <footer className="bg-foreground px-5 py-12 text-background sm:px-8 sm:py-16 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-[1.4fr_0.8fr_1fr]">
          <div>
            <h2 className="text-xl font-bold">codalink</h2>
            <p className="mt-1 font-mono text-xs text-background/65">ENGINEERING</p>
            <p className="mt-4 font-mono text-xs text-background/75">
              INNOVATION · INTEGRATION · ENGINEERING
            </p>
          </div>

          <div className="flex flex-col items-start gap-3">
            <p className="font-mono text-xs uppercase text-background/55">Explore</p>
            <a href="#services" className="text-sm text-background/85 transition-colors hover:text-accent">Services</a>
            <a href="#work" className="text-sm text-background/85 transition-colors hover:text-accent">Our work</a>
            <a href="#company" className="text-sm text-background/85 transition-colors hover:text-accent">Company</a>
            <a href="#contact" className="text-sm text-background/85 transition-colors hover:text-accent">Contact</a>
          </div>

          <div className="flex flex-col items-start gap-3">
            <p className="font-mono text-xs uppercase text-background/55">Call codalink</p>
            <a href="tel:0742145267" className="text-base font-semibold text-background transition-colors hover:text-accent">
              0742145267
            </a>
          </div>
        </div>
        <div className="mt-10 border-t border-background/20 pt-5">
          <p className="text-xs text-background/60">© {new Date().getFullYear()} codalink</p>
        </div>
      </div>
    </footer>
  );
}
