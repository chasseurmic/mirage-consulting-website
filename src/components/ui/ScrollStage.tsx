"use client";

import { useEffect, useRef } from "react";

/**
 * A tall section whose child sticks to the viewport while the visitor scrolls
 * through it. Publishes progress as `--p` (0→1) and `data-step` on the element,
 * so children animate from CSS alone.
 */
export default function ScrollStage({
  span = 3,
  steps = 0,
  className = "",
  stickyClassName = "",
  children,
  id,
}: {
  span?: number;
  steps?: number;
  className?: string;
  stickyClassName?: string;
  children: React.ReactNode;
  id?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const travel = r.height - window.innerHeight;
      const p = travel > 0 ? Math.min(Math.max(-r.top / travel, 0), 1) : 0;
      el.style.setProperty("--p", p.toFixed(4));
      if (steps > 0) el.dataset.step = String(Math.min(steps - 1, Math.floor(p * steps)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [steps]);

  return (
    <div
      ref={ref}
      id={id}
      data-step={steps > 0 ? "0" : undefined}
      className={`relative ${className}`}
      style={{ height: `${span * 100}svh`, ["--p" as string]: 0 }}
    >
      <div className={`sticky top-0 h-svh overflow-hidden ${stickyClassName}`}>{children}</div>
    </div>
  );
}
