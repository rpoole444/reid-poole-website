import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { eventServices } from "@/data/event-services";
import { ARTIST_ID, SITE_URL, pageMetadata, serializeSchema } from "@/lib/seo";
import { TrackedLink } from "@/components/tracked-link";

type Props = { params: Promise<{slug: string}> };
export function generateStaticParams() { return eventServices.map(({slug}) => ({slug})); }

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {slug} = await params;
  const service = eventServices.find(s => s.slug === slug);
  if (!service) return {};
  return pageMetadata({path: `/live-music/${slug}`, title: service.title, description: service.description, image: service.image});
}

export default async function LiveMusicPage({params}: Props) {
  const {slug} = await params;
  const service = eventServices.find(s => s.slug === slug);
  if (!service) notFound();
  const url = `${SITE_URL}/live-music/${slug}`;
  const href = `/book?service=${service.service}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {"@type": "Service", "@id": url + "#service", name: service.serviceType, serviceType: service.serviceType, description: service.description, url, provider: {"@id": ARTIST_ID}, areaServed: {"@type": "State", name: "Colorado"}, image: SITE_URL + service.image},
      {"@type": "BreadcrumbList", itemListElement: [
        {"@type": "ListItem", position: 1, name: "Home", item: SITE_URL},
        {"@type": "ListItem", position: 2, name: service.short, item: url},
      ]},
    ],
  };
  return <main className="interior-page service-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: serializeSchema(schema)}} />
    <article className="interior-content service-content">
      <nav className="service-crumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/#booking">Live music</Link><span aria-hidden="true">/</span><span>{service.short}</span></nav>
      <header className="service-hero">
        <div>
          <p className="eyebrow">Colorado Springs · Live event music</p>
          <h1>{service.title}</h1>
          <h2>{service.heading}</h2>
          <p>{service.intro}</p>
          <div className="service-actions"><TrackedLink href={href} className="button button-primary" eventName="booking_cta_clicked" eventProperties={{source: slug, location: "hero"}}>Check availability ↗</TrackedLink><Link href="/music" className="text-link">Hear the music ↗</Link></div>
          <p className="service-credentials">Authentic New Orleans roots · Professional bandleader · Flexible ensembles</p>
        </div>
        <figure className="service-photo"><Image src={service.image} alt={service.imageAlt} fill priority sizes="(max-width: 900px) 88vw, 45vw" /></figure>
      </header>
      <section className="service-section"><p className="section-label">Set the mood</p><h2>Music for the moments that matter.</h2>
        <div className="service-grid">{service.moments.map(m => <article key={m.title}><h3>{m.title}</h3><p>{m.text}</p></article>)}</div>
      </section>
      <section className="service-section"><p className="section-label">Find your sound</p><h2>Choose a lineup that fits.</h2>
        <div className="service-grid">{service.options.map((option) => <article key={option.href}><h3>{option.title}</h3><p>{option.description}</p><Link href={option.href} className="text-link">Meet the band & listen ↗</Link></article>)}</div>
      </section>
      <section className="service-section"><p className="section-label">Colorado and beyond</p><h2>Based in Colorado Springs. Ready to travel.</h2><p>Available for inquiries in the Springs, Manitou, Pueblo, Denver, the Front Range and mountain communities. Date, lineup, travel and lodging are confirmed in your custom quote.</p><Link href="/pricing" className="text-link">Explore estimated band pricing ↗</Link></section>
      <section className="service-section"><p className="section-label">Plan with confidence</p><h2>Common questions.</h2><div className="service-grid">{service.questions.map(q => <article key={q.question}><h3>{q.question}</h3><p>{q.answer}</p></article>)}</div></section>
      <section className="service-last"><div><p className="section-label">Let&apos;s make it happen</p><h2>Tell me what you&apos;re planning.</h2><p>Share your date, venue and rough budget. I’ll get back to you with a practical next step.</p></div><TrackedLink href={href} className="button button-primary" eventName="booking_cta_clicked" eventProperties={{source: slug, location: "footer"}}>Request a personalized quote ↗</TrackedLink></section>
      <nav className="service-related" aria-label="Other live music services">{eventServices.filter(s => s.slug !== slug).map(s => <Link className="text-link" key={s.slug} href={`/live-music/${s.slug}`}>{s.short} ↗</Link>)}</nav>
    </article>
  </main>;
}
