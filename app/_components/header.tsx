"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Button from "./button";

function Header() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Massages" },
    { href: "/prices", label: "Prices" },
    { href: "/faq", label: "FAQs" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <Link href="/" className="flex flex-col leading-tight">
          <span className="font-serif text-2xl tracking-wide text-foreground">
            Sharlene
          </span>
          <span className="mt-1 text-[0.65rem] font-medium uppercase tracking-[0.24em] text-muted">
            Massage & wellbeing
          </span>
        </Link>
        <nav
          aria-label="Main navigation"
          className="flex flex-wrap items-center gap-2"
        >
          {links.map(({ href, label }) => (
            <Button key={href} href={href} active={pathname === href}>
              {label}
            </Button>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Header;