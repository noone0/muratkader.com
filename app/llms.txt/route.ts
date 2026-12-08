import { dictionaries, links, locales, siteUrl } from "../[lang]/content";

export const dynamic = "force-static";

// Plain-text summary of the site for AI assistants (llmstxt.org), built from the English content.
export function GET() {
  const t = dictionaries.en;

  const body = [
    "# Murat Kader",
    "",
    `> ${t.metaDescription}`,
    "",
    "## About",
    "",
    ...t.about.flatMap((paragraph) => [paragraph, ""]),
    "## Expertise",
    "",
    ...t.expertise.map((item) => `- ${item}`),
    "",
    "## Career",
    "",
    ...t.timeline.map((item) => `- ${item.year} — ${item.org}: ${item.text}`),
    "",
    "## Certifications",
    "",
    ...t.certificates.map((item) =>
      [`- ${item.name} — ${item.issuer}`, item.date].filter(Boolean).join(", "),
    ),
    "",
    "## Pages",
    "",
    ...locales.map(
      (lang) =>
        `- [${dictionaries[lang].metaTitle}](${siteUrl}/${lang}): ${lang.toUpperCase()}`,
    ),
    "",
    "## Contact",
    "",
    `- [LinkedIn](${links.linkedin})`,
    `- [BrandYourself](${links.brandyourself})`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
