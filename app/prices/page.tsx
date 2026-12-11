import Link from "next/link";
import { massageServices } from "../_data/massages";

export default function Prices() {
  return (
    <main className="flex-1">
      <section className="bg-primary/5">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary-dark">
            Pricing
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-tight text-foreground sm:text-6xl">
            Time for you, made simple.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
            Choose the treatment and session length that suit you. All
            sessions are available by appointment.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-16 sm:py-20">
        <div className="overflow-hidden rounded-3xl border border-border bg-surface shadow-sm">
          {massageServices.map((service, index) => (
            <div
              key={service.id}
              className={`flex flex-col gap-3 p-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-8 ${
                index < massageServices.length - 1 ? "border-b border-border" : ""
              }`}
            >
              <div>
                <h2 className="font-serif text-2xl text-foreground">
                  {service.name}
                </h2>
                <p className="mt-1 text-sm text-muted">{service.duration}</p>
              </div>
              <p className="text-2xl font-semibold text-primary-dark">
                {service.price}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm leading-6 text-muted">
          These are indicative example prices in Australian dollars (AUD).
          Update them to reflect your actual services and pricing before
          publishing.
        </p>
        <div className="mt-10 rounded-3xl bg-primary p-7 text-text-primary sm:p-9">
          <h2 className="font-serif text-3xl">Have a massage in mind?</h2>
          <p className="mt-3 max-w-2xl leading-7 text-text-primary/80">
            Get in touch with a question or to request an appointment.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex rounded-full border border-secondary px-5 py-3 font-semibold transition-colors hover:bg-primary-dark"
          >
            Enquire about a booking
          </Link>
        </div>
      </section>
    </main>
  );
}