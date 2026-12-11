import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto bg-foreground text-background">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-10 sm:flex-row sm:items-end sm:justify-between lg:px-8">
        <div>
          <Link href="/" className="font-serif text-2xl text-surface">
            Sharlene
          </Link>
          <p className="mt-2 text-sm text-surface/75">
            Massage & wellbeing, by appointment.
          </p>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
          <Link className="transition-colors hover:text-accent" href="/services">
            Massages
          </Link>
          <Link className="transition-colors hover:text-accent" href="/prices">
            Prices
          </Link>
          <Link className="transition-colors hover:text-accent" href="/faq">
            FAQs
          </Link>
          <Link className="transition-colors hover:text-accent" href="/contact">
            Contact
          </Link>
        </nav>
        <p className="text-xs text-surface/60">
          © Sharlene Massage & Wellbeing
        </p>
      </div>
    </footer>
  );
}