import type { Metadata } from "next";

export const SITE_URL = "https://www.reidpoole.com";
export const ARTIST_ID = SITE_URL + "/#reid-poole";
export const SITE_NAME = "Reid Poole";
export const isPreview = () => process.env.VERCEL_ENV === "preview";

type PageSEO = {
  path: string;
  title: string;
  description: string;
  image?: string;
};

export function pageMetadata({path, title, description, image = "/images/photos/event-band.jpg"}: PageSEO): Metadata {
  const absoluteTitle = `${title} | ${SITE_NAME}`;
  const canonical = new URL(path, SITE_URL).toString();
  const shareImage = new URL(image, SITE_URL).toString();
  return {
    title: { absolute: absoluteTitle },
    description,
    alternates: { canonical },
    ...(isPreview() ? { robots: { index: false, follow: false } } : {}),
    openGraph: { title: absoluteTitle, description, url: canonical, siteName: SITE_NAME, type: "website", locale: "en_US", images: [{url: shareImage, alt: "Reid Poole live music"}] },
    twitter: { card: "summary_large_image", title: absoluteTitle, description, images: [shareImage] },
  };
}

export function serializeSchema(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
