import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CallToAction from "@/components/ui/CallToAction";
import LoopVideo from "@/components/ui/LoopVideo";
import { pillars, servicesInPillar, type Pillar } from "@/content/services";

export const metadata: Metadata = {
  title: "Capabilities",
  description:
    "Ten capabilities, one accountable team: custom software, applied AI, 3D & XR, gamification, strategy, automation, data, cloud & security, modernisation and dedicated teams.",
  alternates: { canonical: "/services" },
};

const pillarIntro: Record<Pillar, string> = {
  build: "New products and experiences: the software, AI and immersive worlds your customers touch.",
  transform: "Better decisions and lighter processes, through strategy, automation and data that change how the business runs.",
  run: "Platforms and people that keep it all working securely, measurably and for the long haul.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="ground-night grain relative isolate overflow-hidden">
        <LoopVideo src="/media/world.mp4" poster="/media/world.webp" rootMargin="0px" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-night/60 via-night/60 to-night" />
        <div className="shell pb-20 pt-40 sm:pb-28 sm:pt-48">
          <p className="label fade-in text-ember">Capabilities</p>
          <h1 className="display display-xl kinetic mt-6 max-w-[12ch]">
            <span className="line">
              <span style={{ ["--i" as string]: 0 }}>Build.</span>
            </span>
            <span className="line">
              <span style={{ ["--i" as string]: 1 }}>Transform.</span>
            </span>
            <span className="line">
              <span style={{ ["--i" as string]: 2 }}>
                <em>Run.</em>
              </span>
            </span>
          </h1>
          <p className="lede fade-in mt-8 max-w-2xl text-bone-soft" style={{ ["--d" as string]: "500ms" }}>
            Ten capabilities that work on their own or together, from the first workshop to the system that runs for the
            next ten years. One team, one contract, one point of accountability.
          </p>
          <nav aria-label="Pillars" className="fade-in mt-10 flex flex-wrap gap-3" style={{ ["--d" as string]: "700ms" }}>
            {(Object.keys(pillars) as Pillar[]).map((p) => (
              <a key={p} href={`#${p}`} className="btn btn-ghost !py-2.5">
                {pillars[p].name} <span className="text-bone-faint">· {pillars[p].line}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {(Object.keys(pillars) as Pillar[]).map((p, pi) => (
        <section key={p} id={p} className={`${pi % 2 ? "ground-sand" : "ground-night"} section`}>
          <div className="shell">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-6">
                <p className="label text-accent">
                  0{pi + 1} · {pillars[p].line}
                </p>
                <h2 className="display display-lg mt-5">{pillars[p].name}</h2>
              </div>
              <p className="lede text-soft lg:col-span-6">{pillarIntro[p]}</p>
            </div>

            <ul className="mt-14 border-t border-line">
              {servicesInPillar(p).map((s) => (
                <li key={s.slug} className="border-b border-line">
                  <Link href={`/services/${s.slug}`} className="group grid gap-6 py-10 md:grid-cols-12 md:items-center">
                    <span className="label text-soft md:col-span-1">{s.index}</span>
                    <span className="md:col-span-5">
                      <span className="display display-md block transition-transform duration-500 group-hover:translate-x-2">{s.name}</span>
                      <span className="mt-3 block text-[1.02rem] text-soft">{s.kicker}</span>
                    </span>
                    <span className="hidden text-[0.95rem] text-soft md:col-span-3 md:block">
                      {s.capabilities
                        .slice(0, 4)
                        .map((c) => c.title)
                        .join(" · ")}
                    </span>
                    <span className="relative aspect-[16/10] overflow-hidden rounded-2xl md:col-span-3">
                      <Image
                        src={s.media.image}
                        alt={s.media.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 25vw"
                        className="object-cover transition-transform duration-[1.2s] group-hover:scale-105"
                      />
                      <span className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-night/70 text-bone backdrop-blur transition-colors group-hover:bg-ember group-hover:text-night">
                        →
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <CallToAction
        title={
          <>
            Not sure where it <em className="shimmer">fits?</em>
          </>
        }
        body="Most projects touch more than one capability. Tell us the problem, not the solution. We'll put the right people around it and tell you honestly where to start."
      />
    </>
  );
}
