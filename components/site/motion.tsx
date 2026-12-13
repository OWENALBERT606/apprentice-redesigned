"use client";

import { useEffect, useRef } from "react";

/** How far down the screen (0 to 1) an element must rise before it appears. */
const REVEAL_LINE = 0.82;

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Reveals every [data-reveal] element as it scrolls into view.
 * Elements are only hidden here, once JavaScript runs and only if they are
 * still below the reveal line, so the page is complete without it.
 * The animation itself lives in globals.css.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (reducedMotion()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.state = "shown";
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: `0px 0px -${(1 - REVEAL_LINE) * 100}% 0px` }
    );

    const hidden: HTMLElement[] = [];
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * REVEAL_LINE) return;
      el.dataset.state = "hidden";
      hidden.push(el);
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      hidden.forEach((el) => delete el.dataset.state);
    };
  }, []);

  return null;
}

/** Use as a ref, for a short message that replaces a long form. */
export const bringIntoView = (el: HTMLElement | null) =>
  el?.scrollIntoView({ block: "center" });

/** Counts up to the number in `value`, e.g. "2.8 million" or "39%". */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const match = value.match(/[\d.]+/);
    if (!el || !match || reducedMotion()) return;
    if (el.getBoundingClientRect().top < window.innerHeight * REVEAL_LINE) return;

    const target = Number(match[0]);
    const decimals = match[0].split(".")[1]?.length ?? 0;
    const show = (n: number) => {
      el.textContent = value.replace(match[0], n.toFixed(decimals));
    };
    let frame = 0;
    show(0);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(Math.max((now - start) / 1400, 0), 1);
          show(target * (1 - (1 - t) ** 4));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { rootMargin: `0px 0px -${(1 - REVEAL_LINE) * 100}% 0px` }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [value]);

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden className="tabular-nums">
        {value}
      </span>
    </>
  );
}
