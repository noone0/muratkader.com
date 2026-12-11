import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { notFound } from "next/navigation";
import {
  defaultLocale,
  dictionaries,
  hasLocale,
  locales,
  ogLocales,
  siteUrl,
} from "./content";
import "../globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin", "latin-ext", "cyrillic"],
});

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin", "latin-ext", "cyrillic"],
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = dictionaries[lang];

  return {
    metadataBase: new URL(siteUrl),
    title: dict.metaTitle,
    description: dict.metaDescription,
    applicationName: "Murat Kader",
    authors: [{ name: "Murat Kader", url: siteUrl }],
    creator: "Murat Kader",
    keywords: ["Murat Kader", "Path", ...dict.expertise],
    alternates: {
      canonical: `/${lang}`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}`])),
        "x-default": `/${defaultLocale}`,
      },
      // Machine-readable summary for AI assistants.
      types: { "text/plain": "/llms.txt" },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { "max-image-preview": "large", "max-snippet": -1 },
    },
    openGraph: {
      title: dict.metaTitle,
      description: dict.metaDescription,
      url: `/${lang}`,
      siteName: "Murat Kader",
      type: "profile",
      firstName: "Murat",
      lastName: "Kader",
      locale: ogLocales[lang],
      alternateLocale: locales
        .filter((l) => l !== lang)
        .map((l) => ogLocales[l]),
      images: [
        { url: "/og.jpg", width: 1200, height: 630, alt: dict.photoAlt },
        {
          url: "/murat-kader.jpg",
          width: 800,
          height: 800,
          alt: dict.photoAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.metaTitle,
      description: dict.metaDescription,
      images: [{ url: "/og.jpg", alt: dict.photoAlt }],
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html
      lang={lang}
      className={`${inter.variable} ${playfair.variable}`}
      suppressHydrationWarning
    >
      <body>
        {/* Enables scroll-reveal styles before first paint; without JS everything stays visible. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('anim')",
          }}
        />
        {children}
      </body>
    </html>
  );
}
