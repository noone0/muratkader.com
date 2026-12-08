import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { dictionaries, hasLocale, links, locales } from "./content";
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

const index = (i: number) => ({ "--i": i }) as CSSProperties;

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = dictionaries[lang];

  return (
    <div className={styles.page}>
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

        <footer className={styles.footer}>© Murat Kader</footer>
      </div>
    </div>
  );
}
