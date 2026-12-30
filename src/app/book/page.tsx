import Link from "next/link";
import { BookingForm } from "@/components/booking-form";

export const metadata = {
  title: "Book Reid",
  description:
    "Request live music, lessons, artist mentorship, event direction, or music technology services from Reid Poole.",
  openGraph: {
    title: "Book Reid Poole",
    description:
      "Request live music, lessons, artist mentorship, event direction, or music technology services from Reid Poole.",
    url: "/book",
    images: ["/images/photos/event-band.jpg"],
  },
};

const serviceDefaults: Record<string, string> = {
  performance: "Live performance",
  lessons: "Private lessons",
  technology: "Music technology",
  wedding: "Wedding music",
  private: "Corporate or private event",
};

const trustSignals = [
  "New Orleans-trained bandleader with two decades of stage experience",
  "Colorado Springs based, available for local and traveling work",
  "Flexible lineups for ceremonies, cocktail hours, concerts, parties, and lessons",
  "Clear next steps before any booking commitment",
];

const commonEvents = [
  "Weddings, receptions, and cocktail hours",
  "Corporate and private events",
  "Festivals, summer concerts, and community events",
  "Second lines, parades, and New Orleans-style brass features",
  "Private lessons, workshops, and artist mentorship",
  "Music technology consulting and musician-focused web builds",
];

const faqs = [
  [
    "How fast will I hear back?",
    "Most inquiries receive a reply within 1-2 business days. Time-sensitive events are prioritized when the date is close.",
  ],
  [
    "Do I need every detail figured out?",
    "No. Share the date, location, rough guest count, budget range, and the feeling you want. The lineup and plan can be shaped from there.",
  ],
  [
    "Can you help choose the right band size?",
    "Yes. Reid can recommend a solo, small group, brass band, full band, or custom lineup based on the room, schedule, and budget.",
  ],
  [
    "What happens after I submit?",
    "You will receive a confirmation email. Reid will review the details and reply with availability, questions, and practical next steps.",
  ],
];

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string | string[]; band?: string | string[] }>;
}) {
  const params = await searchParams;
  const requestedService = params.service;
  const band = typeof params.band === "string" ? ({ "poole-and-the-gang": "Poole & The Gang", "night-owls": "Reid Poole & The Night Owls", quintet: "Reid Poole Quintet" } as Record<string,string>)[params.band] : undefined;
  const serviceKey = Array.isArray(requestedService)
    ? requestedService[0]
    : requestedService;
  const defaultService = serviceKey ? serviceDefaults[serviceKey] || "" : "";

  return (
    <main className="interior-page booking-page">
      <article className="interior-content booking-content">
        <div className="booking-intro">
          <div>
            <p className="eyebrow">Start a conversation</p>
            <h1>Let&apos;s book some live music.</h1>
          </div>
          <div className="booking-aside">
            <p>
              Share what you know so far. Dates, budgets, and details can
              change; a strong starting point helps me respond with useful
              options.
            </p>
            <dl>
              <div>
                <dt>Based in</dt>
                <dd>Colorado Springs</dd>
              </div>
              <div>
                <dt>Available for</dt>
                <dd>Local and traveling work</dd>
              </div>
              <div>
                <dt>Direct email</dt>
                <dd>
                  <a href="mailto:poole.reid@gmail.com">poole.reid@gmail.com</a>
                </dd>
              </div>
            </dl>
            <Link className="booking-pricing-link" href="/pricing">
              Review estimated band pricing <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <BookingForm defaultService={defaultService} band={band} />
        <section className="booking-next-steps" aria-labelledby="booking-next-steps-title">
          <div>
            <p className="section-label">What happens next</p>
            <h2 id="booking-next-steps-title">A clear path after you click send.</h2>
          </div>
          <div className="booking-step-grid">
            <article>
              <span>01</span>
              <h3>Confirmation</h3>
              <p>
                You get a confirmation email immediately so you know the inquiry
                arrived.
              </p>
            </article>
            <article>
              <span>02</span>
              <h3>Review</h3>
              <p>
                Reid checks the date, format, location, lineup needs, and the
                best musical fit.
              </p>
            </article>
            <article>
              <span>03</span>
              <h3>Reply</h3>
              <p>
                Most replies arrive within 1-2 business days with availability,
                questions, or next-step options.
              </p>
            </article>
          </div>
        </section>

        <section className="booking-proof" aria-label="Booking trust signals">
          <div>
            <p className="section-label">Why people book Reid</p>
            <ul>
              {trustSignals.map((signal) => (
                <li key={signal}>{signal}</li>
              ))}
            </ul>
          </div>
          <blockquote>
            &ldquo;Great music. Fair professional pay. A clear and easy booking
            process.&rdquo;
          </blockquote>
        </section>

        <section className="booking-common" aria-labelledby="booking-common-title">
          <p className="section-label">Common inquiries</p>
          <h2 id="booking-common-title">The form works for more than gigs.</h2>
          <div>
            {commonEvents.map((eventType) => (
              <span key={eventType}>{eventType}</span>
            ))}
          </div>
        </section>

        <section className="booking-faq" aria-labelledby="booking-faq-title">
          <p className="section-label">Questions before booking</p>
          <h2 id="booking-faq-title">Quick answers.</h2>
          <div>
            {faqs.map(([question, answer]) => (
              <article key={question}>
                <h3>{question}</h3>
                <p>{answer}</p>
              </article>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
