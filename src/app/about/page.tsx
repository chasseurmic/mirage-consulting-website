import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CallToAction from "@/components/ui/CallToAction";
import HubClocks from "@/components/home/HubClocks";
import { Mark } from "@/components/brand/Logo";
import { principles, site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Mirage Consulting is the technology and digital-transformation brand of Mirage Capital Ventures FZE, headquartered in the SPC Free Zone, Sharjah, UAE, with teams in Europe and Nepal.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="ground-night grain relative isolate overflow-hidden">
        <Image src="/media/hero-dunes.webp" alt="Sand dunes at dusk" fill priority sizes="100vw" className="-z-10 object-cover opacity-50" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-night/40 via-night/70 to-night" />
        <div className="shell pb-24 pt-40 sm:pt-48">
          <p className="label fade-in text-ember">About</p>
          <h1 className="display display-xl kinetic mt-6 max-w-[16ch]">
            <span className="line">
              <span style={{ ["--i" as string]: 0 }}>Why we&apos;re called</span>
            </span>
            <span className="line">
              <span style={{ ["--i" as string]: 1 }}>
                <em className="shimmer">Mirage.</em>
              </span>
            </span>
          </h1>
        </div>
      </section>

      <section className="ground-night pb-[var(--section)]">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Mark className="h-24 w-24 text-ember" />
          </div>
          <div className="space-y-6 text-[1.15rem] leading-relaxed text-bone-soft lg:col-span-7">
            <p className="display display-sm text-bone">
              A mirage is light bending over hot sand, a picture of something that isn&apos;t there yet, so convincing you
              start walking towards it.
            </p>
            <p>
              Every digital transformation begins exactly like that. A platform that would change the business, an AI that
              would take the drudgery away, a 3D experience customers would talk about. It looks close. Then the horizon
              keeps moving.
            </p>
            <p>
              We are the people who walk out to it with measuring tape and a compiler. We test whether it&apos;s real, we
              build the parts that are, and we tell you honestly about the parts that aren&apos;t. That is the whole idea
              behind the name, and the promise behind the brand: <span className="text-bone">we make the mirage real.</span>
            </p>
          </div>
        </div>
      </section>

      <section className="ground-sand section">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="label text-accent">Who we are</p>
            <h2 className="display display-lg mt-5">Part of a group that trades for real.</h2>
          </div>
          <div className="space-y-5 text-[1.08rem] lg:col-span-7">
            <p>
              Mirage Consulting is the technology and digital-transformation brand of{" "}
              <a href={site.parent.url} className="font-medium text-accent link-underline" target="_blank" rel="noopener">
                {site.parent.name}
              </a>
              , a group headquartered in the SPC Free Zone in Sharjah, United Arab Emirates. The group is active in physical
              commodity trading, technology, and blockchain &amp; digital assets.
            </p>
            <p className="text-soft">
              That matters. We didn&apos;t learn about operations from case studies: we live with documents, counterparties,
              deadlines and margins every day. It makes us impatient with technology that looks good in a demo but
              doesn&apos;t survive a Monday morning, and it shapes how we build for every client.
            </p>
            <p className="text-soft">
              Our people work across the UAE, Europe and Nepal: client leadership close to the Gulf, architecture and
              delivery management in European hours, engineering and QA in a team that has worked together for years.
            </p>
          </div>
        </div>
      </section>

      <section className="ground-night section">
        <div className="shell">
          <p className="label text-ember">Where we are</p>
          <h2 className="display display-lg mt-5 max-w-3xl">Three hubs, one team.</h2>
          <div className="mt-12">
            <HubClocks />
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-[1.5rem] border border-line-night p-7">
              <p className="label text-bone-faint">Headquarters</p>
              <p className="mt-3 text-lg">
                {site.address.line1}, {site.address.city}
                <br />
                {site.address.country}
              </p>
              <p className="mt-2 text-bone-soft">{site.hours}</p>
            </div>
            <div className="rounded-[1.5rem] border border-line-night p-7">
              <p className="label text-bone-faint">The group</p>
              <p className="mt-3 text-lg">{site.parent.name}</p>
              <a href={site.parent.url} target="_blank" rel="noopener" className="mt-2 inline-block text-ember link-underline">
                miragecapitalventures.com ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="ground-night-2 section">
        <div className="shell">
          <p className="label text-ember">What we believe</p>
          <div className="mt-10 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {principles.map((p) => (
              <div key={p.title} className="rise border-t border-line-night pt-6">
                <h3 className="display display-sm">{p.title}</h3>
                <p className="mt-3 text-bone-soft">{p.body}</p>
              </div>
            ))}
          </div>
          <Link href="/approach" className="btn btn-ghost mt-14">
            How we work <span className="arrow" aria-hidden>→</span>
          </Link>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
