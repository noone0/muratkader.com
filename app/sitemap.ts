import type { MetadataRoute } from "next";
import {
  defaultLocale,
  lastUpdated,
  locales,
  siteUrl,
} from "./[lang]/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = {
    ...Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}`])),
    "x-default": `${siteUrl}/${defaultLocale}`,
  };

  return locales.map((lang) => ({
    url: `${siteUrl}/${lang}`,
    lastModified: lastUpdated,
    changeFrequency: "monthly",
    priority: lang === defaultLocale ? 1 : 0.9,
    alternates: { languages },
  }));
}
