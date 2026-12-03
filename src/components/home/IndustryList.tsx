"use client";

import Link from "next/link";
import { useRef } from "react";
import { industries } from "@/content/site";

/** Sector list; on pointer devices a photo follows the cursor over the hovered row. */
export default function IndustryList() {
  const wrap = useRef<HTMLDivElement>(null);
  const float = useRef<HTMLDivElement>(null);
  const imgs = useRef<(HTMLImageElement | null)[]>([]);

  const move = (e: React.PointerEvent) => {
    const r = wrap.current!.getBoundingClientRect();
    float.current!.style.transform = `translate(${e.clientX - r.left - 160}px, ${e.clientY - r.top - 110}px)`;
  };
  const show = (i: number) => {
    float.current!.style.opacity = "1";
    imgs.current.forEach((img, j) => img && (img.style.opacity = i === j ? "1" : "0"));
  };
  const hide = () => {
    float.current!.style.opacity = "0";
  };

  return (
    <div ref={wrap} className="relative" onPointerMove={move} onPointerLeave={hide}>
      <div
        ref={float}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-10 hidden h-[220px] w-[320px] overflow-hidden rounded-2xl opacity-0 shadow-2xl transition-opacity duration-300 [@media(hover:hover)]:block"
      >
        {industries.map((ind, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={ind.slug}
            ref={(el) => {
              imgs.current[i] = el;
            }}
            src={ind.image}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300"
          />
        ))}
      </div>
      <ul className="border-t border-line">
        {industries.map((ind, i) => (
          <li key={ind.slug} className="border-b border-line" onPointerEnter={() => show(i)}>
            <Link
              href={`/industries#${ind.slug}`}
              className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 py-6 transition-colors sm:grid-cols-[3.5rem_1fr_1fr_auto]"
            >
              <span className="label text-soft">{String(i + 1).padStart(2, "0")}</span>
              <span className="display display-sm transition-transform duration-500 group-hover:translate-x-2">{ind.name}</span>
              <span className="hidden text-[0.95rem] text-soft sm:block">{ind.solutions.join(" · ")}</span>
              <span className="text-accent transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
