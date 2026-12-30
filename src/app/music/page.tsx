import Link from "next/link";
import {
  PhotoLibrary,
  RecordingLibrary,
  VideoLibrary,
} from "@/components/media-gallery";

const musicProjects = [
  { title: "Poole & The Gang", description: "Original New Orleans funk and R&B.", href: "/bands/poole-and-the-gang" },
  {
    title: "New Orleans Big Beat",
    description: "New Orleans spirit, assembled in Colorado.",
    href: "https://www.youtube.com/playlist?list=PLPld8-NBbGLs",
  },
  {
    title: "Dinosaurchestra",
    description: "Eclectic traditional jazz with wit and teeth.",
    href: "https://dinosaurchestra.bandcamp.com/music",
  },
  {
    title: "Reid Poole & The Night Owls",
    description: "Late-night swing and timeless songs.",
    href: "/bands/night-owls",
  },
  {
    title: "Reid Poole Quintet",
    description: "Modern jazz, improvisation, and original voices.",
    href: "/bands/quintet",
  },
];

export const metadata = {
  title: "Music",
  description:
    "Listen to and explore the musical projects of trumpeter and bandleader Reid Poole.",
  openGraph: {
    title: "Music | Reid Poole",
    description:
      "Selected recordings, videos, and musical projects from trumpeter and bandleader Reid Poole.",
    url: "/music",
    images: ["/images/photos/dba-band.jpg"],
  },
};

export default function MusicPage() {
  return (
    <main className="interior-page music-page">
      <article className="interior-content">
        <p className="eyebrow">Selected music</p>
        <h1>Different bands. One deep pulse.</h1>
        <p className="music-intro">
          Two decades of jazz, brass band, swing, funk, vocals, and
          improvisation, from New Orleans clubs to Colorado stages.
        </p>
        <Link className="text-link music-project-link" href="/projects">
          See the complete project roster <span aria-hidden="true">↗</span>
        </Link>
        <div className="music-list">
          {musicProjects.map((project, index) => (
            <Link
              href={project.href}
              target={project.href.startsWith("http") ? "_blank" : undefined}
              rel={project.href.startsWith("http") ? "noreferrer" : undefined}
              key={project.title}
            >
              <span>0{index + 1}</span>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <b aria-hidden="true">↗</b>
            </Link>
          ))}
        </div>
        <RecordingLibrary />
        <VideoLibrary />
        <PhotoLibrary preview />
      </article>
    </main>
  );
}
