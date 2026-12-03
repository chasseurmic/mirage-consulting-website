"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "@/components/brand/Logo";
import { pillars, servicesInPillar, type Pillar } from "@/content/services";

const links = [
  { href: "/approach", label: "Approach" },
  { href: "/industries", label: "Industries" },
  { href: "/about", label: "About" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const lastY = useRef(0);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 320 && y > lastY.current + 4);
      if (y < lastY.current - 4) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMega(false);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobile]);

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMega(true);
  };
  const closeMegaSoon = () => {
    closeTimer.current = setTimeout(() => setMega(false), 160);
  };
  const closeAll = () => {
    setMega(false);
    setMobile(false);
  };

  const solid = scrolled || mega;
  const inServices = pathname.startsWith("/services");

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-500 ${
          hidden && !mega && !mobile ? "-translate-y-full" : "translate-y-0"
        } ${solid ? "border-b border-line-night bg-night/85 backdrop-blur-xl" : "border-b border-transparent"}`}
        style={{ ["--line" as string]: "var(--line-night)", ["--soft" as string]: "var(--bone-soft)" }}
      >
        <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
          <Link href="/" onClick={closeAll} aria-label="Mirage Consulting home" className="haze-hover shrink-0">
            <Logo size="md" />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            <div onMouseEnter={openMega} onMouseLeave={closeMegaSoon}>
              <button
                type="button"
                aria-expanded={mega}
                aria-controls="mega-menu"
                onClick={() => setMega((v) => !v)}
                className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-[0.95rem] transition-colors hover:text-bone ${
                  inServices || mega ? "text-bone" : "text-bone-soft"
                }`}
              >
                Capabilities
                <svg className={`h-3 w-3 transition-transform duration-300 ${mega ? "rotate-180" : ""}`} viewBox="0 0 12 12" fill="none" aria-hidden>
                  <path d="m2.5 4.5 3.5 3.5 3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={closeAll}
                className={`rounded-full px-4 py-2 text-[0.95rem] transition-colors hover:text-bone ${
                  pathname === l.href ? "text-bone" : "text-bone-soft"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/contact" onClick={closeAll} className="btn btn-ember hidden !py-2.5 !text-[0.92rem] sm:inline-flex">
              Start a project <span className="arrow" aria-hidden>→</span>
            </Link>
            <button
              type="button"
              className="relative flex h-11 w-11 items-center justify-center rounded-full border border-line-night lg:hidden"
              aria-label={mobile ? "Close menu" : "Open menu"}
              aria-expanded={mobile}
              onClick={() => setMobile((v) => !v)}
            >
              <span className={`absolute h-px w-5 bg-bone transition-transform duration-300 ${mobile ? "rotate-45" : "-translate-y-1"}`} />
              <span className={`absolute h-px w-5 bg-bone transition-transform duration-300 ${mobile ? "-rotate-45" : "translate-y-1"}`} />
            </button>
          </div>
        </div>

        {/* Mega menu */}
        <div
          id="mega-menu"
          onMouseEnter={openMega}
          onMouseLeave={closeMegaSoon}
          className={`absolute inset-x-0 top-full hidden border-b border-line-night bg-night/95 backdrop-blur-xl transition-[opacity,transform] duration-300 lg:block ${
            mega ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
          }`}
        >
          <div className="shell grid grid-cols-12 gap-8 py-10">
            {(Object.keys(pillars) as Pillar[]).map((p) => (
              <div key={p} className="col-span-3">
                <p className="label text-ember">
                  {pillars[p].name} <span className="text-bone-faint">· {pillars[p].line}</span>
                </p>
                <ul className="mt-5 space-y-1">
                  {servicesInPillar(p).map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        onClick={closeAll}
                        tabIndex={mega ? 0 : -1}
                        className="group -mx-3 block rounded-xl px-3 py-2.5 transition-colors hover:bg-night-3"
                      >
                        <span className="flex items-baseline gap-3">
                          <span className="label text-bone-faint">{s.index}</span>
                          <span className="font-medium text-bone">{s.name}</span>
                        </span>
                        <span className="mt-0.5 block pl-[2.15rem] text-[0.86rem] leading-snug text-bone-soft">{s.kicker}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <Link
              href="/services"
              onClick={closeAll}
              tabIndex={mega ? 0 : -1}
              className="group relative col-span-3 overflow-hidden rounded-2xl border border-line-night"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/media/voxels.webp" alt="" className="absolute inset-0 h-full w-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-transparent" />
              <span className="relative flex h-full min-h-64 flex-col justify-end p-6">
                <span className="label text-ember">All capabilities</span>
                <span className="display display-sm mt-2">Ten ways we make it real</span>
                <span className="mt-3 text-sm text-bone-soft">See how they connect →</span>
              </span>
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 overflow-y-auto bg-night transition-opacity duration-300 lg:hidden ${
          mobile ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!mobile}
      >
        <div className="shell pb-16 pt-28">
          <nav aria-label="Mobile">
            {(Object.keys(pillars) as Pillar[]).map((p) => (
              <div key={p} className="mb-8">
                <p className="label text-ember">{pillars[p].name}</p>
                <ul className="mt-3 border-t border-line-night">
                  {servicesInPillar(p).map((s) => (
                    <li key={s.slug} className="border-b border-line-night">
                      <Link href={`/services/${s.slug}`} onClick={closeAll} tabIndex={mobile ? 0 : -1} className="flex items-baseline gap-3 py-3.5 text-lg">
                        <span className="label text-bone-faint">{s.index}</span>
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="grid grid-cols-2 gap-3">
              {[{ href: "/services", label: "All capabilities" }, ...links].map((l) => (
                <Link key={l.href} href={l.href} onClick={closeAll} tabIndex={mobile ? 0 : -1} className="rounded-2xl border border-line-night px-4 py-4 text-lg">
                  {l.label}
                </Link>
              ))}
            </div>
            <Link href="/contact" onClick={closeAll} tabIndex={mobile ? 0 : -1} className="btn btn-ember mt-8 w-full justify-center">
              Start a project →
            </Link>
          </nav>
        </div>
      </div>
    </>
  );
}
