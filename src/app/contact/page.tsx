import type { Metadata } from "next";
import Image from "next/image";
import ContactForm from "@/components/contact/ContactForm";
import { hubs, site } from "@/content/site";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with Mirage Consulting: software, applied AI, 3D & XR, gamification, automation, data, cloud and dedicated teams. We reply within one business day.",
  alternates: { canonical: "/contact" },
};

const next = [
  ["We reply within one business day", "You hear from a named person, not a ticket queue, usually with a couple of questions."],
  ["A 30-minute call", "We listen to the problem, the constraints and the people involved, and tell you honestly if we're the right team."],
  ["A written proposal", "Scope, approach and a fixed price for discovery or a prototype. NDA first, if you prefer."],
];

export default function ContactPage() {
  const interests = [...services.map((s) => s.short), "Not sure yet"];

  return (
    <>
      <section className="ground-night grain relative isolate overflow-hidden">
        <Image src="/media/night.webp" alt="" fill priority sizes="100vw" className="-z-10 object-cover opacity-40" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-night/30 via-night/70 to-night" />
        <div className="shell pb-16 pt-40 sm:pt-48">
          <p className="label fade-in text-ember">Contact</p>
          <h1 className="display display-xl kinetic mt-6 max-w-[14ch]">
            <span className="line">
              <span style={{ ["--i" as string]: 0 }}>Tell us what</span>
            </span>
            <span className="line">
              <span style={{ ["--i" as string]: 1 }}>
                you <em>see.</em>
              </span>
            </span>
          </h1>
          <p className="lede fade-in mt-8 max-w-2xl text-bone-soft" style={{ ["--d" as string]: "500ms" }}>
            A product idea, a process that hurts, a world you want people to walk into. Describe the mirage and we&apos;ll tell
            you honestly what it would take to make it real.
          </p>
        </div>
      </section>

      <section className="ground-night pb-[var(--section)]">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="rounded-[1.75rem] border border-line-night bg-night-2 p-7 sm:p-10 lg:col-span-7">
            <ContactForm interests={interests} />
          </div>

          <aside className="space-y-10 lg:col-span-5">
            <div>
              <p className="label text-bone-faint">Write to us</p>
              <a href={`mailto:${site.email}`} className="mt-4 inline-block text-[1.3rem] font-medium tracking-[-0.01em] text-ember [overflow-wrap:anywhere] link-underline">
                {site.email}
              </a>
              <p className="mt-4 text-bone-soft">
                {site.address.line1}, {site.address.city}, {site.address.country}
                <br />
                {site.hours}
              </p>
            </div>

            <div>
              <p className="label text-bone-faint">What happens next</p>
              <ol className="mt-5 space-y-5">
                {next.map(([t, b], i) => (
                  <li key={t} className="grid grid-cols-[2.5rem_1fr] gap-4">
                    <span className="display flex h-10 w-10 items-center justify-center rounded-full border border-line-night text-[0.95rem] text-ember">
                      {i + 1}
                    </span>
                    <span>
                      <span className="block font-semibold">{t}</span>
                      <span className="mt-1 block text-bone-soft">{b}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <p className="label text-bone-faint">Where we work</p>
              <ul className="mt-4 border-t border-line-night">
                {hubs.map((h) => (
                  <li key={h.name} className="flex items-baseline justify-between gap-4 border-b border-line-night py-3.5">
                    <span>{h.name}</span>
                    <span className="text-right text-sm text-bone-faint">{h.role}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
