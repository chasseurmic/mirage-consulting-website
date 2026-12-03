import type { Metadata } from "next";
import Image from "next/image";
import CallToAction from "@/components/ui/CallToAction";
import { industries } from "@/content/site";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Digital transformation for trade and logistics, financial services, retail, manufacturing, real estate and hospitality, healthcare, energy and the public sector.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <section className="ground-night grain relative isolate overflow-hidden">
        <Image src="/media/dubai.webp" alt="Dubai at night from above" fill priority sizes="100vw" className="-z-10 object-cover opacity-45" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-night/40 via-night/60 to-night" />
        <div className="shell pb-24 pt-40 sm:pt-48">
          <p className="label fade-in text-ember">Industries</p>
          <h1 className="display display-xl kinetic mt-6 max-w-[15ch]">
            <span className="line">
              <span style={{ ["--i" as string]: 0 }}>Technology that</span>
            </span>
            <span className="line">
              <span style={{ ["--i" as string]: 1 }}>
                speaks <em>business.</em>
              </span>
            </span>
          </h1>
          <p className="lede fade-in mt-8 max-w-2xl text-bone-soft" style={{ ["--d" as string]: "500ms" }}>
            We grew up inside a trading group, not a software bubble. That shows in how we work with every sector: we learn
            the operation first, then we write the code.
          </p>
          <nav aria-label="Sectors" className="fade-in mt-10 flex flex-wrap gap-2" style={{ ["--d" as string]: "700ms" }}>
            {industries.map((i) => (
              <a key={i.slug} href={`#${i.slug}`} className="rounded-full border border-line-night bg-night/50 px-4 py-2 text-sm text-bone-soft backdrop-blur transition-colors hover:text-bone">
                {i.name}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {industries.map((ind, i) => (
        <section key={ind.slug} id={ind.slug} className={`${i % 2 ? "ground-sand" : "ground-night"} py-[clamp(4rem,8vw,7rem)]`}>
          <div className={`shell grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
            <div className={`relative aspect-[16/11] overflow-hidden rounded-[1.75rem] ${i % 2 ? "lg:order-2" : ""}`}>
              <Image src={ind.image} alt="" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              <span className="display absolute bottom-4 left-5 text-[4.5rem] leading-none text-bone/30">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <div className="rise">
              <p className="label text-accent">Sector {String(i + 1).padStart(2, "0")}</p>
              <h2 className="display display-md mt-5">{ind.name}</h2>
              <p className="lede mt-5 text-soft">{ind.body}</p>
              <ul className="mt-8 border-t border-line">
                {ind.solutions.map((s) => (
                  <li key={s} className="flex items-center gap-4 border-b border-line py-3.5">
                    <span className="h-2 w-2 shrink-0 rotate-45 bg-[var(--accent)]" aria-hidden />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}

      <CallToAction
        title={
          <>
            Your sector isn&apos;t listed? <em className="shimmer">Good.</em>
          </>
        }
        body="Most of what we do travels well across industries. Tell us how your operation works and where it hurts, and we'll tell you honestly whether we're the right team."
      />
    </>
  );
}
