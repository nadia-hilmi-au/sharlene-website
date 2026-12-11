import Link from "next/link";

export default function Contact() {
  return (
    <main className="flex-1">
      <section className="bg-primary/5">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary-dark">
            Contact & bookings
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight text-foreground sm:text-6xl">
            Your next moment of calm starts here.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
            Have a question or ready to book? Send me an email and we can find
            the right massage for you.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:py-20 lg:grid-cols-[1fr_0.8fr] lg:px-8">
        <div className="rounded-3xl bg-surface p-7 shadow-sm sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Get in touch
          </p>
          <h2 className="mt-3 font-serif text-3xl text-foreground">
            Let’s talk about your appointment.
          </h2>
          <p className="mt-4 leading-7 text-muted">
            Let me know which treatment you’re interested in, when you’re
            available and any preferences you’d like to share ahead of time.
          </p>
          <a
            href="mailto:contact@example.com?subject=Massage%20booking%20enquiry"
            className="mt-7 inline-flex rounded-full bg-primary px-6 py-3 font-semibold text-text-primary transition-colors hover:bg-button-hover"
          >
            Send an email
          </a>
          <p className="mt-4 text-sm leading-6 text-muted">
            Temporary email address: replace{" "}
            <span className="font-medium text-foreground">
              contact@example.com
            </span>{" "}
            with Sharlene’s real contact email before launch.
          </p>
        </div>

        <aside className="flex flex-col justify-between rounded-3xl bg-primary p-7 text-text-primary sm:p-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
              A few things to know
            </p>
            <h2 className="mt-3 font-serif text-3xl">At your pace.</h2>
            <ul className="mt-6 space-y-4 leading-7 text-text-primary/85">
              <li>Sessions are by appointment.</li>
              <li>Prices and session lengths are indicative examples.</li>
              <li>
                You’re welcome to share preferences or ask questions ahead of
                time.
              </li>
            </ul>
          </div>
          <Link
            href="/services"
            className="mt-10 inline-flex font-semibold text-surface underline decoration-secondary underline-offset-4 transition-colors hover:text-secondary"
          >
            Explore the massages
          </Link>
        </aside>
      </section>
    </main>
  );
}