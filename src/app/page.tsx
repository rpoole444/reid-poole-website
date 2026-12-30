import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { GigSchedule } from "@/components/gig-schedule";
import { LazyPlayer } from "@/components/lazy-player";
import { bandcampEmbedUrl } from "@/components/media-gallery";
import { projects } from "@/data/projects";
import { eventServices } from "@/data/event-services";
import { pageMetadata } from "@/lib/seo";
import { TrackedLink } from "@/components/tracked-link";

export const revalidate = 300;
export const metadata: Metadata = pageMetadata({
  path: "/",
  title: "Colorado Springs Live Music, Wedding & Event Bands",
  description: "Hire Colorado Springs live music for weddings, corporate events, concerts and festivals. Reid Poole brings authentic New Orleans funk, swing, jazz and brass to Colorado.",
  image: "/images/photos/event-band.jpg",
});

export default function Home() {
  return (
    <main className="booking-first">
      <section className="hero booking-hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">Colorado Springs · New Orleans roots</p>
          <h1 id="hero-title">Reid Poole<span>Colorado live music with soul.</span></h1>
          <p className="hero-intro">Trumpeter, vocalist and bandleader. Book original funk and R&B, New Orleans brass, jazz and swing for weddings, corporate events, festivals and unforgettable Colorado celebrations.</p>
          <div className="hero-actions">
            <TrackedLink className="button button-primary" href="/book?service=performance" eventName="booking_cta_clicked" eventProperties={{source:"home",location:"hero"}}>Book live music ↗</TrackedLink>
            <Link className="text-link" href="#listen">Hear the music ↓</Link>
          </div>
          <p className="hero-credentials">New Orleans bandstands · Glenn Miller Orchestra alum · Based in Colorado</p>
        </div>
        <figure className="booking-hero-photo">
          <Image src="/images/photos/closeup-performance.webp" alt="Reid Poole performing trumpet" fill priority unoptimized sizes="(max-width: 760px) 90vw, 45vw" />
          <figcaption>On the bandstand.</figcaption>
        </figure>
      </section>

      <section className="listen-section" id="listen">
        <div className="section-heading"><div><p className="section-label">Listen & watch</p><h2>Hear the groove.</h2></div><Link className="text-link" href="/music">Explore the music archive ↗</Link></div>
        <div className="listen-grid">
          <article><LazyPlayer src="https://www.youtube-nocookie.com/embed/MqynNzRBlU4" title="Live New Orleans groove" video /><h3>Live performance</h3><p>Reid on the bandstand • archival video</p></article>
          <article><LazyPlayer src={bandcampEmbedUrl("4251663932", "2615630888")} title="New Orleans Run" /><h3>New Orleans Run</h3><p>Original music • Dinosaurchestra recording</p></article>
          <article><LazyPlayer src="https://www.youtube-nocookie.com/embed/XB38EFv4hYg" title="Dance for Daddy" video /><h3>Dance for Daddy</h3><p>Hi-Fi Swingtet • archival swing performance</p></article>
        </div>
      </section>

      <GigSchedule />

      <section className="work" id="bands">
        <div className="section-heading work-heading"><div><p className="section-label">Find your band</p><h2>Three ways to move a room.</h2></div><Link className="text-link" href="/projects">All projects ↗</Link></div>
        <div className="band-grid">
          {projects.slice(0,3).map(project => <article className="band-card" key={project.title}>
            <Link href={project.href!} className="band-image"><Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 760px) 90vw, 30vw" /></Link>
            <div><p className="section-label">{project.category}</p><h3>{project.title}</h3><p>{project.description}</p><Link className="text-link" href={project.href!}>Music, lineup & booking ↗</Link></div>
          </article>)}
        </div>
      </section>

      <section className="booking-paths" id="booking">
        <p className="section-label">Book Colorado live music</p><h2>What are you planning?</h2><p className="booking-path-intro">Based in Colorado Springs, serving Manitou, Pueblo, Denver, the Front Range and Colorado mountain communities. Let’s find the right band for your event.</p>
        <div className="booking-path-grid">
          {eventServices.map(service => <article key={service.slug}><h3>{service.short}</h3><p>{service.summary}</p><Link href={`/live-music/${service.slug}`} className="button button-primary">Explore {service.short.toLowerCase()} ↗</Link></article>)}
        </div>
      </section>
      <section className="statement" id="about"><p className="section-label">Meet Reid</p><h2>New Orleans experience. Colorado roots.</h2><div className="statement-detail"><p>After more than a decade working in New Orleans, I returned to Colorado to make original music, lead great bands and teach the next generation.</p><Link className="text-link dark-link" href="/about">Read my story ↗</Link></div></section>
      <section className="other-work"><h2>Beyond the bandstand.</h2><p>Music education, mentorship and technology built by a working musician.</p><div><Link className="text-link" href="/book?service=lessons">Lessons & workshops ↗</Link><Link className="text-link" href="/projects">Technology & community projects ↗</Link></div></section>
    </main>
  );
}
