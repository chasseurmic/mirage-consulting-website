"use client";

import { useEffect, useRef } from "react";

/** Muted ambient loop that only downloads and plays while on screen. */
export default function LoopVideo({
  src,
  poster,
  className = "",
  rootMargin = "200px",
}: {
  src: string;
  poster: string;
  className?: string;
  rootMargin?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!v.getAttribute("src")) v.setAttribute("src", src);
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { rootMargin },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src, rootMargin]);

  return <video ref={ref} poster={poster} muted loop playsInline preload="none" aria-hidden className={className} />;
}
