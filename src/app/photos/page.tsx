import { pageMetadata } from "@/lib/seo";
import { PhotoLibrary } from "@/components/media-gallery";

export const metadata = pageMetadata({
  path: "/photos",
  title: "Live Music Photos & Press Images",
  description: "Explore Reid Poole’s performance and press photos from New Orleans and Colorado, including trumpet, jazz, brass band and live event music.",
  image: "/images/photos/downtown-portrait.jpg",
});

export default function PhotosPage() {
  return (
    <main className="interior-page">
      <article className="interior-content photo-page">
        <p className="eyebrow">The archive</p>
        <h1>Photos with some life in them.</h1>
        <p className="music-intro">
          Performance, portrait, community, and behind-the-scenes images from
          New Orleans to Colorado.
        </p>
        <PhotoLibrary />
      </article>
    </main>
  );
}
