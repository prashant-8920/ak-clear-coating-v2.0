import { siteConfig } from "@/config/site";

export default function sitemap() {
  return ["", "/about", "/services", "/projects", "/contact", "/privacy-policy"].map((p) => ({
    url: `${siteConfig.url}${p}`, lastModified: new Date(), changeFrequency: "monthly", priority: p === "" ? 1 : 0.7,
  }));
}
