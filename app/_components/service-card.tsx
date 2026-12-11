import Image from "next/image";
import Link from "next/link";
import type { MassageService } from "../_data/massages";

export default function ServiceCard({
  service,
}: {
  service: MassageService;
}) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-border bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-surface/90 px-3 py-1 text-xs font-medium text-foreground backdrop-blur">
          {service.duration}
        </span>
      </div>
      <div className="p-6 sm:p-7">
        <h3 className="font-serif text-2xl text-foreground">{service.name}</h3>
        <p className="mt-3 min-h-16 text-sm leading-6 text-muted">
          {service.description}
        </p>
        <div className="mt-6 flex items-end justify-between gap-4 border-t border-border pt-5">
          <div>
            <span className="text-xs uppercase tracking-[0.16em] text-muted">
              Indicative price
            </span>
            <p className="mt-1 text-xl font-semibold text-primary-dark">
              {service.price}
            </p>
          </div>
          <Link
            href="/contact"
            className="text-sm font-semibold text-primary-dark underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
          >
            Book
          </Link>
        </div>
      </div>
    </article>
  );
}
