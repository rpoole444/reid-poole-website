import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/seo";
import { eventServices } from "@/data/event-services";

const routes = [
  "",
  "/about",
  "/book",
  "/music",
  "/photos",
  "/pricing",
  "/projects",
  "/bands/poole-and-the-gang",
  "/bands/night-owls",
  "/bands/quintet",
  ...eventServices.map(service => `/live-music/${service.slug}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${SITE_URL}${route || "/"}`,
  }));
}
