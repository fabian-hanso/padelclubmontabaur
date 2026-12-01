import type { MetadataRoute } from "next";

const BASE = "https://www.padelclub-montabaur.de";
const routes = ["", "/club", "/buchung", "/events", "/sponsoring", "/faq", "/kontakt", "/impressum", "/datenschutz"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: `${BASE}${r}`, priority: r === "" ? 1 : 0.7 }));
}
