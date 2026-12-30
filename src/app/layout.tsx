import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.reidpoole.com"),
  title: {
    default: "Reid Poole | Colorado Live Music & Bands",
    template: "%s | Reid Poole",
  },
  description:
    "Colorado Springs musician, New Orleans-trained bandleader, music educator, and music technologist Reid Poole.",
  openGraph: {
    title: "Reid Poole | Colorado Live Music & Bands",
    description:
      "Live music, artist development, education, and technology built with creative purpose.",
    url: "https://www.reidpoole.com",
    siteName: "Reid Poole",
    type: "website",
    images: ["/images/photos/blue-hour-brass.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Reid Poole | Colorado Live Music & Bands",
    description:
      "Live music, artist development, education, and technology built with creative purpose.",
    images: ["/images/photos/blue-hour-brass.jpg"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.reidpoole.com/#website",
      name: "Reid Poole",
      url: "https://www.reidpoole.com",
    },
    {
      "@type": "Person",
      "@id": "https://www.reidpoole.com/#reid-poole",
      name: "Reid Poole",
      url: "https://www.reidpoole.com",
      image: "https://www.reidpoole.com/images/photos/littleman-performance.jpg",
      jobTitle: [
        "Musician",
        "Bandleader",
        "Music Educator",
        "Music Technologist",
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Colorado Springs",
        addressRegion: "CO",
        addressCountry: "US",
      },
      sameAs: [
        "https://www.instagram.com/reid_poole_music/",
        "https://www.youtube.com/user/rpoole444/featured",
        "https://www.facebook.com/reidpoolemusic",
      ],
      knowsAbout: [
        "Jazz trumpet",
        "New Orleans brass band music",
        "Live event music",
        "Music education",
        "Music technology",
      ],
    },
    {
      "@type": "MusicGroup",
      "@id": "https://www.reidpoole.com/#poole-and-the-gang",
      name: "Poole & The Gang",
      url: "https://www.reidpoole.com/bands/poole-and-the-gang",
      image:
        "https://www.reidpoole.com/images/projects/poole-and-the-gang/horizontal-wordmark.jpg",
      genre: ["Jazz", "Funk", "Soul", "New Orleans music"],
      founder: { "@id": "https://www.reidpoole.com/#reid-poole" },
      areaServed: ["Colorado Springs", "Colorado", "United States"],
      subjectOf: {
        "@type": "WebPage",
        name: "Live upcoming show schedule",
        url: "https://app.alpinegrooveguide.com/artists/poole-and-the-gang",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <SiteHeader />
        {children}
        <footer><Link className="wordmark footer-mark" href="/">Reid Poole</Link><p>Live music · Colorado</p><div><Link href="/book">Booking</Link><a href="https://www.instagram.com/reid_poole_music/">Instagram</a><a href="https://www.youtube.com/user/rpoole444/featured">YouTube</a><a href="https://www.facebook.com/reidpoolemusic">Facebook</a></div><small>© {new Date().getFullYear()} Reid Poole</small></footer>
        <Analytics />
      </body>
    </html>
  );
}
