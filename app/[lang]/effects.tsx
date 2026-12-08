"use client";

import { useEffect, useRef } from "react";
import styles from "./page.module.css";

const MAX_DEPTH_METERS = 40;

// Reveals [data-reveal] elements as they scroll into view and drives the depth gauge.
export function Effects() {
  const gauge = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-visible", "");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    document
      .querySelectorAll("[data-reveal]")
      .forEach((element) => observer.observe(element));

    let frame = 0;
    const update = () => {
      frame = 0;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0;
      gauge.current?.style.setProperty("--p", progress.toFixed(4));
      if (label.current) {
        label.current.textContent = `−${Math.round(progress * MAX_DEPTH_METERS)} m`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={gauge} className={styles.gauge} aria-hidden="true">
      <div className={styles.gaugeTrack}>
        <div className={styles.gaugeMarker}>
          <span ref={label} className={styles.gaugeLabel}>
            −0 m
          </span>
        </div>
      </div>
    </div>
  );
}
