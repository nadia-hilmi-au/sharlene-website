import Image from "next/image";
import Link from "next/link";
import Button from "./_components/button";
import ServiceCard from "./_components/service-card";
import { massageServices } from "./_data/massages";

export default function Home() {
  return (
    <main className="flex-1">
      <section className="overflow-hidden bg-primary/5">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:py-20 lg:grid-cols-[1fr_0.9fr] lg:gap-16 lg:px-8 lg:py-24">
          <div className="animate-fade-up">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary-dark">
              Massage & wellbeing with Sharlene
            </p>
            <h1 className="mt-5 max-w-2xl font-serif text-5xl leading-[1.08] text-foreground sm:text-6xl lg:text-7xl">
              Make time to slow down{" "}
              <span className="italic text-primary">and breathe.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              Give yourself a little breathing space. Every session is
              personalised around your preferences and the time you have.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button href="/contact">Book a session</Button>
              <Link
                href="/services"
                className="font-semibold text-primary-dark underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
              >
                Explore the massages
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-border pt-6 text-sm text-muted">
              <span>Personalised sessions</span>
              <span>30–75 minutes</span>
              <span>By appointment</span>
            </div>
          </div>

          <div className="animate-fade-up animation-delay-150 relative mx-auto w-full max-w-xl">
            <div className="absolute -left-5 -top-5 h-28 w-28 rounded-full border border-accent/50 sm:-left-8 sm:-top-8 sm:h-40 sm:w-40" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl">
              <Image
                src="/massage-hero.jpg"
                alt="An oil massage in a calm, light-filled room"
                fill
                loading="eager"
                sizes="(max-width: 1024px) 90vw, 42vw"
                className="animate-soft-zoom object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/35 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/30 bg-surface/90 p-5 backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-7">
                <p className="font-serif text-2xl text-foreground">
                  Your time, your pace.
                </p>
                <p className="mt-1 text-sm text-muted">
                  A warm welcome and a treatment chosen together.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:py-24 lg:px-8">
        <div className="animate-fade-up mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
            Choose your moment
          </p>
          <h2 className="mt-4 font-serif text-4xl text-foreground sm:text-5xl">
            Thoughtful massages for your wellbeing
          </h2>
          <p className="mt-4 leading-7 text-muted">
            A calm, considered approach to massage, with your comfort and
            preferences at the centre.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {massageServices.slice(0, 3).map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="font-semibold text-primary-dark underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
          >
            View all massages
          </Link>
        </div>
      </section>

      <section className="bg-primary text-text-primary">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:px-8">
          <div className="animate-fade-up">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-secondary">
              A treatment shaped around you
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">
              Time to reconnect with yourself.
            </h2>
          </div>
          <div className="animate-fade-up animation-delay-150">
            <p className="max-w-2xl leading-7 text-text-primary/80">
              Before each session, we take a moment to talk through what
              you’re looking for. Pressure, pace and areas of focus can be
              adjusted to suit your preferences and comfort.
            </p>
            <Link
              href="/faq"
              className="mt-6 inline-flex font-semibold text-surface underline decoration-accent underline-offset-4 transition-colors hover:text-secondary"
            >
              Find answers to common questions
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:py-24 lg:px-8">
        <div className="flex flex-col gap-6 rounded-[2rem] bg-surface p-8 shadow-sm sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
              Ready to make a little time for yourself?
            </p>
            <h2 className="mt-3 max-w-2xl font-serif text-3xl text-foreground sm:text-4xl">
              Let’s find the massage that feels right for you.
            </h2>
          </div>
          <Button href="/contact">Contact Sharlene</Button>
        </div>
      </section>
    </main>
  );
}
