import Link from "next/link";
import ServiceCard from "../_components/service-card";
import { massageServices } from "../_data/massages";

export default function Services() {
  return (
    <main className="flex-1">
      <section className="bg-primary/5">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary-dark">
            The treatments
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight text-foreground sm:text-6xl">
            Find a massage to suit you.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
            Explore the treatments on offer. We can tailor the pace and
            pressure to your preferences at the start of your appointment.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:py-20 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {massageServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
        <p className="mt-8 text-sm leading-6 text-muted">
          All prices shown are indicative examples and should be updated
          before publishing. These massages are for general wellbeing and are
          not a substitute for medical advice or treatment.
        </p>
        <div className="mt-10 rounded-3xl bg-secondary/50 p-7 sm:p-9">
          <h2 className="font-serif text-3xl text-foreground">
            Not sure which massage to choose?
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-muted">
            If you’re deciding between treatments, get in touch and we can
            work out which session best suits your preferences.
          </p>
          <Link
            href="/contact"
            className="mt-5 inline-flex font-semibold text-primary-dark underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
          >
            Make an enquiry
          </Link>
        </div>
      </section>
    </main>
  );
}