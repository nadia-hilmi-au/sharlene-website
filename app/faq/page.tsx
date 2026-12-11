import Link from "next/link";

const questions = [
  {
    question: "How do I choose the right massage?",
    answer:
      "Have a look through the treatment descriptions and let me know what you’re looking for when you enquire. We can choose the session length, pace and pressure together.",
  },
  {
    question: "What happens at the start of an appointment?",
    answer:
      "We’ll take a few moments to talk about what you’re after, your preferences and any areas you’d like avoided, so the session can be tailored to your comfort.",
  },
  {
    question: "Do I need to bring anything?",
    answer:
      "There’s no special equipment to bring. Just wear something comfortable for arriving and heading home.",
  },
  {
    question: "Can I ask for a different pressure?",
    answer:
      "Absolutely. Let me know what feels comfortable for you, either before or during the session. Everyone’s preferences are different.",
  },
  {
    question: "What if I need to cancel or reschedule?",
    answer:
      "Please let me know as soon as you can so we can discuss another time. Any specific cancellation arrangements can be confirmed when you book.",
  },
  {
    question: "Do these massages replace medical care?",
    answer:
      "No. These massages are for general wellbeing and relaxation and aren’t a substitute for medical advice or treatment. If you have a health concern, speak with a qualified health professional before booking.",
  },
];

export default function Faq() {
  return (
    <main className="flex-1">
      <section className="bg-primary/5">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary-dark">
            Good to know
          </p>
          <h1 className="mt-4 font-serif text-5xl text-foreground sm:text-6xl">
            Frequently asked questions
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
            A few answers to help you feel prepared for your session.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-16 sm:py-20">
        <div className="divide-y divide-border rounded-3xl border border-border bg-surface px-6 sm:px-9">
          {questions.map(({ question, answer }) => (
            <details key={question} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-medium text-foreground marker:hidden">
                <span>{question}</span>
                <span
                  aria-hidden="true"
                  className="text-2xl font-light text-primary transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="max-w-3xl pt-4 leading-7 text-muted">{answer}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-center text-muted">
          Can’t find what you’re looking for?{" "}
          <Link
            href="/contact"
            className="font-semibold text-primary-dark underline decoration-accent underline-offset-4"
          >
            Get in touch.
          </Link>
        </p>
      </section>
    </main>
  );
}