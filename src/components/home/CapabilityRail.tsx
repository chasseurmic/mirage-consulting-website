import Link from "next/link";
import Image from "next/image";
import ScrollStage from "@/components/ui/ScrollStage";
import { pillars, services } from "@/content/services";

/** Pinned on desktop: vertical scroll pans the ten capabilities sideways. Swipeable on touch screens. */
export default function CapabilityRail() {
  return (
    <ScrollStage
      span={4.2}
      className="ground-night max-lg:h-auto!"
      stickyClassName="max-lg:static! max-lg:h-auto! flex flex-col justify-center"
    >
      <div className="shell flex items-end justify-between gap-8 pb-10 pt-24 lg:pt-10">
        <div>
          <p className="label text-ember">Capabilities · 10</p>
          <h2 className="display display-lg mt-4 max-w-3xl">
            Ten ways we make it <em>real</em>.
          </h2>
        </div>
        <div className="hidden w-64 shrink-0 lg:block">
          <p className="label text-bone-faint">Build → Transform → Run</p>
          <div className="mt-3 h-px w-full bg-line-night">
            <div className="h-px origin-left bg-ember" style={{ transform: "scaleX(var(--p))" }} />
          </div>
        </div>
      </div>

      <div className="max-lg:snap-x max-lg:snap-mandatory max-lg:overflow-x-auto max-lg:pb-16 [scrollbar-width:none]">
        <ul
          className="flex w-max gap-5 px-[var(--gutter)] max-lg:transform-none! lg:will-change-transform"
          style={{ transform: "translateX(calc(var(--p) * (100vw - 100%)))" }}
        >
          {services.map((s) => (
            <li key={s.slug} className="snap-start">
              <Link
                href={`/services/${s.slug}`}
                className="group relative flex h-[min(64svh,36rem)] w-[min(82vw,25rem)] flex-col justify-end overflow-hidden rounded-[1.5rem] border border-line-night"
              >
                <Image
                  src={s.media.image}
                  alt={s.media.alt}
                  fill
                  sizes="(max-width: 1024px) 82vw, 25rem"
                  className="object-cover opacity-75 transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-night via-night/55 to-night/10" />
                <span className="absolute left-5 top-5 flex items-center gap-2">
                  <span className="label rounded-full border border-bone/20 bg-night/50 px-2.5 py-1 text-bone backdrop-blur">
                    {pillars[s.pillar].name}
                  </span>
                </span>
                <span className="display absolute right-5 top-4 text-[2.6rem] text-bone/25">{s.index}</span>
                <span className="relative p-6">
                  <span className="display display-sm block">{s.name}</span>
                  <span className="mt-3 block text-[0.95rem] leading-snug text-bone-soft">{s.kicker}</span>
                  <span className="mt-5 flex items-center gap-2 text-sm text-ember">
                    Explore
                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
          <li className="snap-start">
            <Link
              href="/services"
              className="group flex h-[min(64svh,36rem)] w-[min(82vw,22rem)] flex-col justify-between rounded-[1.5rem] border border-dashed border-line-night p-6 transition-colors hover:border-ember"
            >
              <span className="label text-bone-faint">Overview</span>
              <span>
                <span className="display display-sm block">How they fit together</span>
                <span className="mt-3 block text-bone-soft">Build, transform and run. One team, end to end.</span>
                <span className="mt-5 block text-ember">All capabilities →</span>
              </span>
            </Link>
          </li>
        </ul>
      </div>
    </ScrollStage>
  );
}
