import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { LazyPlayer } from "@/components/lazy-player";
import { bandcampEmbedUrl } from "@/components/media-gallery";

const bands = [
 { slug: "poole-and-the-gang", project: projects[0], lineup: "Core trio: trumpet and vocals, organ and drums. Expanded five-piece with guitar and an additional horn.", fit: "Concerts, festivals, listening rooms, dance floors and celebrations.", media: bandcampEmbedUrl("4251663932","2615630888"), mediaTitle: "New Orleans Run (Dinosaurchestra archival recording)", video: false },
 { slug: "night-owls", project: projects[1], lineup: "Swing ensemble and New Orleans-style brass configurations; lineup tailored to the room and occasion.", fit: "Swing dances, weddings, cocktail hours, parades, second lines and community celebrations.", media: "https://www.youtube-nocookie.com/embed/XB38EFv4hYg", mediaTitle: "Swing performance (Hi-Fi Swingtet archival video)", video: true },
 { slug: "quintet", project: projects[2], lineup: "Five-piece ensemble; instrumentation and repertoire tailored to the concert.", fit: "Jazz festivals, concert series, listening rooms and educational programs.", media: "https://www.youtube-nocookie.com/embed/bfkp_8rUTno", mediaTitle: "Reid’s New Orleans performance archive", video: true },
];
export function generateStaticParams() { return bands.map(({slug})=>({slug})); }
export async function generateMetadata({params}: {params: Promise<{slug:string}>}) {
 const {slug} = await params;
 const band = bands.find(b=>b.slug === slug);
 if (!band) return {};
 return pageMetadata({path: `/bands/${band.slug}`, title: `${band.project.title} – Colorado Live Band`, description: band.project.description + " Available for Colorado concerts and events. Hear Reid’s music and inquire about dates.", image: band.project.image});
}
export default async function BandPage({params}: {params: Promise<{slug:string}>}) {
 const {slug} = await params;
 const band = bands.find(b=>b.slug===slug);
 if (!band) notFound();
 return <main className="interior-page"><article className="interior-content band-detail">
   <Link className="text-link" href="/#bands">← All bands</Link>
   <div className="band-detail-grid"><div><p className="eyebrow">{band.project.category}</p><h1>{band.project.title}</h1><p className="hero-intro">{band.project.description}</p><Link className="button button-primary" href={`/book?service=performance&band=${slug}`}>Book this band ↗</Link></div><div className="band-detail-photo"><Image src={band.project.image} alt={band.project.imageAlt} fill priority sizes="(max-width: 760px) 90vw, 45vw" /></div></div>
   <div className="band-detail-info"><section><h2>Lineup</h2><p>{band.lineup}</p><h2>Great for</h2><p>{band.fit}</p><Link className="text-link" href={`/book?service=performance&band=${slug}`}>Request availability and a quote ↗</Link></section><section><h2>Listen to Reid</h2><p>Selected archival music illustrating Reid’s musical roots, not a recording of the current lineup.</p><div className="band-player"><LazyPlayer src={band.media} title={band.mediaTitle} video={band.video}/></div><Link href="/music" className="text-link">More music and videos ↗</Link></section></div>
   <section className="press-kit"><p className="section-label">For bookers & presenters</p><h2>Press information</h2><p>{band.project.description} {band.lineup} Based in Colorado Springs. Available for local and traveling engagements.</p><p><a className="text-link" href={band.project.image} download>Download band artwork ↓</a> <Link className="text-link" href="/photos">Performance photos ↗</Link></p><p>Booking and press inquiries: <a href="mailto:poole.reid@gmail.com">poole.reid@gmail.com</a></p></section>
 </article></main>;
}
