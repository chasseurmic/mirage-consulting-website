"use client";

import { useEffect, useRef } from "react";

/** A paragraph that lights up word by word as it crosses the viewport. Wrap a word in *asterisks* to accent it. */
export default function ScrollWords({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1");
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh * 0.82 - r.top) / (r.height + vh * 0.3);
      el.style.setProperty("--p", Math.min(Math.max(p, 0), 1).toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <p ref={ref} className={className} style={{ ["--n" as string]: words.length, ["--p" as string]: 0 }}>
      {words.map((w, i) => {
        const accent = w.startsWith("*");
        const clean = w.replace(/\*/g, "");
        return (
          <span
            key={i}
            className={accent ? "text-accent" : undefined}
            style={{
              ["--i" as string]: i,
              opacity: "clamp(0.16, calc(var(--p) * var(--n) * 1.25 - var(--i)), 1)",
              transition: "opacity .25s linear",
            }}
          >
            {clean}{" "}
          </span>
        );
      })}
    </p>
  );
}
