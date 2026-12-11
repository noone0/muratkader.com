import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  dictionaries,
  hasLocale,
  lastUpdated,
  links,
  locales,
  published,
  siteUrl,
} from "./content";
import { Effects } from "./effects";
import styles from "./page.module.css";

const NAME = "Murat Kader";

// Fixed values so the server render is deterministic: [left %, size px, duration s, delay s, drift px]
const BUBBLES = [
  [4, 10, 19, 2, 30],
  [11, 6, 14, 9, -20],
  [18, 16, 24, 5, 40],
  [26, 8, 17, 12, -30],
  [33, 5, 13, 1, 18],
  [41, 12, 21, 15, -36],
  [49, 7, 16, 7, 24],
  [57, 18, 26, 3, -44],
  [64, 6, 15, 11, 22],
  [71, 11, 20, 17, -28],
  [78, 8, 18, 6, 34],
  [85, 14, 23, 13, -38],
  [91, 5, 12, 4, 16],
  [96, 9, 19, 10, -22],
];

// [top %, width px, duration s, delay s, opacity, swims right-to-left]
const FISH: [number, number, number, number, number, boolean][] = [
  [14, 54, 38, 3, 0.3, false],
  [22, 30, 30, 16, 0.22, true],
  [36, 24, 27, 8, 0.2, false],
  [38, 20, 27, 9.2, 0.18, false],
  [41, 22, 27, 7.1, 0.2, false],
  [55, 70, 46, 22, 0.26, true],
  [66, 28, 32, 12, 0.2, false],
  [78, 44, 36, 27, 0.24, true],
  [88, 26, 29, 19, 0.18, false],
];

const index = (i: number) => ({ "--i": i }) as CSSProperties;

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = dictionaries[lang];

  const personId = `${siteUrl}/#person`;
  const pathId = `${siteUrl}/#path`;
  const pageUrl = `${siteUrl}/${lang}`;

  const person = {
    "@type": "Person",
    "@id": personId,
    name: NAME,
    givenName: "Murat",
    familyName: "Kader",
    url: siteUrl,
    image: {
      "@type": "ImageObject",
      "@id": `${siteUrl}/#photo`,
      url: `${siteUrl}/murat-kader.jpg`,
      width: 800,
      height: 800,
      caption: t.photoAlt,
    },
    description: t.metaDescription,
    jobTitle: t.role,
    worksFor: { "@id": pathId },
    birthDate: "1984",
    birthPlace: {
      "@type": "Place",
      name: "Istanbul",
      address: { "@type": "PostalAddress", addressCountry: "TR" },
    },
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Marmara University" },
      {
        "@type": "Organization",
        name: "limango",
        parentOrganization: { "@type": "Organization", name: "Otto Group" },
      },
      { "@type": "Organization", name: "Microsoft" },
    ],
    knowsAbout: t.expertise,
    hasCredential: t.certificates.map((item) => ({
      "@type": "EducationalOccupationalCredential",
      name: item.name,
      recognizedBy: { "@type": "Organization", name: item.issuer },
    })),
    mainEntityOfPage: { "@id": `${pageUrl}#profile` },
    sameAs: [links.linkedin, links.brandyourself],
  };

  const path = {
    "@type": "Organization",
    "@id": pathId,
    name: "PATH",
    alternateName: "Path Software & Product House",
    legalName: "PATH İnternet Çözüm Hizmetleri A.Ş.",
    url: links.path,
    founder: { "@id": personId },
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Murat Kader",
        inLanguage: locales,
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#profile`,
        url: pageUrl,
        name: t.metaTitle,
        description: t.metaDescription,
        inLanguage: lang,
        dateCreated: published,
        dateModified: lastUpdated,
        isPartOf: { "@id": `${siteUrl}/#website` },
        primaryImageOfPage: { "@id": `${siteUrl}/#photo` },
        mainEntity: { "@id": personId },
        hasPart: { "@id": `${pageUrl}#faq` },
      },
      person,
      path,
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        url: pageUrl,
        inLanguage: lang,
        about: { "@id": personId },
        mainEntity: t.faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className={styles.rays} aria-hidden="true" />
      <div className={styles.bubbles} aria-hidden="true">
        {BUBBLES.map(([x, size, duration, delay, drift]) => (
          <span
            key={x}
            style={
              {
                "--x": `${x}%`,
                "--s": `${size}px`,
                "--d": `${duration}s`,
                "--delay": `-${delay}s`,
                "--w": `${drift}px`,
              } as CSSProperties
            }
          />
        ))}
      </div>
      <div className={styles.fish} aria-hidden="true">
        {FISH.map(([y, size, duration, delay, opacity, reverse]) => (
          <span
            key={y}
            className={reverse ? styles.swimReverse : styles.swim}
            style={
              {
                "--y": `${y}%`,
                "--s": `${size}px`,
                "--d": `${duration}s`,
                "--delay": `-${delay}s`,
                "--o": opacity,
              } as CSSProperties
            }
          >
            <svg viewBox="0 0 64 32">
              <path className={styles.tail} d="M12 16 L0 5 L4 16 L0 27 Z" />
              <path d="M9 16 C19 2 45 2 60 16 C45 30 19 30 9 16 Z" />
              <path d="M28 6 L36 0 L40 6 Z" />
              <circle className={styles.eye} cx="49" cy="13" r="1.7" />
            </svg>
          </span>
        ))}
      </div>
      <div className={styles.diverLayer} aria-hidden="true">
        <div className={styles.diver}>
          <svg viewBox="0 0 220 60">
            {/* Speargun: barrel, tip, handle */}
            <path className={styles.gun} d="M132 29.8 L206 26.8 L206 29.2 L132 32.2 Z" />
            <path className={styles.spearTip} d="M206 28 L219 27.5 L208 24 Z" />
            <path className={styles.gun} d="M138.5 31 L141.5 31 L138.5 38 L135.5 38 Z" />
            {/* Legs with long freediving fins, kicking in opposite phase */}
            <g className={styles.legA}>
              <rect x="42" y="26.5" width="34" height="7" rx="3.5" />
              <path d="M44 26.5 L8 23 L2 30 L8 37 L44 33.5 Z" />
            </g>
            <g className={styles.legB}>
              <rect x="42" y="27.5" width="34" height="7" rx="3.5" />
              <path d="M44 27.5 L8 24 L2 31 L8 38 L44 34.5 Z" />
            </g>
            {/* Torso, extended arm, head with mask */}
            <rect x="70" y="23" width="48" height="14" rx="7" />
            <rect x="108" y="27.5" width="30" height="7" rx="3.5" />
            <circle cx="123" cy="25" r="7.5" />
            <path className={styles.mask} d="M126 21 L131 22 L131 27 L126 27 Z" />
          </svg>
        </div>
      </div>
      <Effects />

      <div className={styles.content}>
        <header className={styles.topbar}>
          <span className={styles.mark}>MK</span>
          <nav aria-label={t.languageLabel} className={styles.langs}>
            {locales.map((l) => (
              <Link
                key={l}
                href={`/${l}`}
                hrefLang={l}
                aria-current={l === lang ? "page" : undefined}
                className={styles.lang}
              >
                {l.toUpperCase()}
              </Link>
            ))}
          </nav>
        </header>

        <main>
          <section className={styles.hero}>
            <div className={styles.photoWrap}>
              <span className={styles.ripple} />
              <span className={styles.ripple} />
              <span className={styles.ring} />
              <Image
                src="/murat-kader.jpg"
                alt={t.photoAlt}
                width={800}
                height={800}
                sizes="168px"
                loading="eager"
                fetchPriority="high"
                className={styles.photo}
              />
            </div>
            <h1 className={styles.name} aria-label={NAME}>
              {NAME.split("").map((letter, i) => (
                <span key={i} aria-hidden="true" style={index(i)}>
                  {letter === " " ? " " : letter}
                </span>
              ))}
            </h1>
            <p className={styles.role}>{t.role}</p>
            <ul className={styles.highlights}>
              {t.highlights.map((item, i) => (
                <li key={item} style={index(i)}>
                  {item}
                </li>
              ))}
            </ul>
            <div className={styles.scrollCue} aria-hidden="true">
              <span />
            </div>
          </section>

          <section className={styles.section} data-reveal>
            <h2>{t.aboutTitle}</h2>
            {t.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>

          <section className={styles.section} data-reveal>
            <h2>{t.expertiseTitle}</h2>
            <ul className={`${styles.chips} ${styles.stagger}`}>
              {t.expertise.map((item, i) => (
                <li key={item} style={index(i)}>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.section} data-reveal>
            <h2>{t.careerTitle}</h2>
            <ol className={`${styles.timeline} ${styles.stagger}`}>
              {t.timeline.map((item, i) => (
                <li key={item.org} style={index(i)}>
                  <span className={styles.year}>{item.year}</span>
                  <div>
                    <h3>{item.org}</h3>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.section} data-reveal>
            <h2>{t.certificatesTitle}</h2>
            <ul className={`${styles.certs} ${styles.stagger}`}>
              {t.certificates.map((item, i) => (
                <li key={item.name} style={index(i)}>
                  <h3>{item.name}</h3>
                  <p>{item.issuer}</p>
                  {(item.date || item.id) && (
                    <p className={styles.certMeta}>
                      {[item.date, item.id].filter(Boolean).join(" · ")}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.section} data-reveal>
            <h2>{t.faqTitle}</h2>
            <div className={`${styles.faq} ${styles.stagger}`}>
              {t.faq.map((item, i) => (
                <div key={item.q} style={index(i)}>
                  <h3>{item.q}</h3>
                  <p>{item.a}</p>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.section} data-reveal>
            <h2>{t.contactTitle}</h2>
            <p>{t.contactText}</p>
            <div className={styles.actions}>
              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer me"
                className={styles.primary}
              >
                LinkedIn
              </a>
              <a
                href={links.brandyourself}
                target="_blank"
                rel="noopener noreferrer me"
                className={styles.secondary}
              >
                {t.otherProfile}
              </a>
            </div>
          </section>
        </main>

        <footer className={styles.footer}>
          © Murat Kader ·{" "}
          <time dateTime={lastUpdated}>
            {new Intl.DateTimeFormat(lang, {
              dateStyle: "long",
              timeZone: "UTC",
            }).format(new Date(lastUpdated))}
          </time>
        </footer>
      </div>
    </div>
  );
}
