import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.portfolio,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${site.portfolio}/work/react-compat-check`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
