import type { MetadataRoute } from "next";

const baseUrl = "https://www.reidpoole.com";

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
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
