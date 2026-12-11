import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  active?: boolean;
};

export default function Button({
  href,
  children,
  active = false,
}: ButtonProps) {
  const activeClasses = active
    ? "border-button-border"
    : "border-transparent";

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`inline-flex items-center justify-center rounded-full border border-solid px-5 py-3 text-sm font-medium text-text-primary transition-colors hover:bg-button-hover bg-button-background ${activeClasses}`}
    >
      {children}
    </Link>
  );
}