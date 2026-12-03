import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CallToAction from "@/components/ui/CallToAction";
import { engagementModels, principles, process } from "@/content/site";

export const metadata: Metadata = {
  title: "Approach",
  description:
    "How Mirage Consulting works: discovery, prototype, delivery and operation; fixed-price, capped, managed and dedicated-team engagement models; AI-assisted delivery with human sign-off.",
  alternates: { canonical: "/approach" },
};

const quality = [
  ["Code review on every change", "No change reaches production without a second pair of senior eyes."],
  ["Automated tests from sprint one", "Unit, integration and end-to-end suites run in CI on every commit."],
  ["Security scans in the pipeline", "Dependencies, secrets and container images checked automatically."],
  ["AI contribution report", "On request, we show which parts of a deliverable were AI-assisted and how they were verified."],
  ["Documentation with each increment", "Architecture decisions, runbooks and user docs written as we go, not at the end."],
  ["Weekly status, monthly review", "A short written update every week; a review of scope, budget and risks every month."],
];

export default function ApproachPage() {
  return (
    <>
      <section className="ground-night grain relative isolate overflow-hidden">
        <Image src="/media/team-wall.webp" alt="A team planning on a glass wall" fill priority sizes="100vw" className="-z-10 object-cover opacity-35" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-night/50 via-night/70 to-night" />
        <div className="shell pb-24 pt-40 sm:pt-48">
          <p className="label fade-in text-ember">Approach</p>
          <h1 className="display display-xl kinetic mt-6 max-w-[16ch]">
            <span className="line">
              <span style={{ ["--i" as string]: 0 }}>Evidence over</span>
            </span>
            <span className="line">
              <span style={{ ["--i" as string]: 1 }}>
                <em>slideware.</em>
              </span>
            </span>
          </h1>
          <p className="lede fade-in mt-8 max-w-2xl text-bone-soft" style={{ ["--d" as string]: "500ms" }}>
            We prototype before we commit, measure against numbers we agree up front, and hand you everything we build. Here
            is exactly how an engagement runs.
          </p>
        </div>
      </section>

      {/* Process — sticky timeline */}
      <section className="ground-sand section">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="label text-accent">Four phases</p>
              <h2 className="display display-md mt-5">From mirage to production.</h2>
              <p className="mt-6 text-soft">
                Each phase ends with something you can see, test or sign, plus a decision point. You can stop after any of
                them and keep everything produced so far.
              </p>
            </div>
          </div>
          <ol className="relative space-y-6 lg:col-span-8">
            {process.map((p) => (
              <li key={p.step} className="rise grid gap-6 rounded-[1.5rem] border border-line bg-sand-2 p-7 sm:grid-cols-[7rem_1fr] sm:p-9">
                <div>
                  <p className="display text-[3.4rem] text-accent">{p.step}</p>
                  <p className="label mt-1 text-soft">{p.time}</p>
                </div>
                <div>
                  <h3 className="display display-sm">{p.name}</h3>
                  <p className="mt-3 text-[1.05rem]">{p.body}</p>
                  <p className="mt-5 inline-flex rounded-full bg-ink px-4 py-2 text-[0.9rem] text-sand">Output: {p.output}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Principles */}
      <section className="ground-night section">
        <div className="shell">
          <p className="label text-ember">Principles</p>
          <h2 className="display display-lg mt-5 max-w-3xl">Six things we don&apos;t compromise on.</h2>
          <div className="mt-14 grid gap-px overflow-hidden rounded-[1.5rem] border border-line-night bg-line-night md:grid-cols-2 lg:grid-cols-3">
            {principles.map((p, i) => (
              <div key={p.title} className="rise bg-night p-8">
                <p className="label text-bone-faint">0{i + 1}</p>
                <h3 className="display display-sm mt-5">{p.title}</h3>
                <p className="mt-3 text-bone-soft">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI + human */}
      <section className="ground-night-2 section">
        <div className="shell grid items-center gap-14 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem]">
            <Image src="/media/code.webp" alt="Code reflected in a developer's glasses" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-tr from-night/70 to-transparent" />
            <p className="label absolute bottom-5 left-5 text-bone">AI drafts · humans sign off</p>
          </div>
          <div>
            <p className="label text-ember">AI-assisted delivery</p>
            <h2 className="display display-md mt-5">
              The speed of AI. The judgement of <em>senior engineers.</em>
            </h2>
            <p className="lede mt-6 text-bone-soft">
              AI tools write first drafts of code, tests and documentation, and take on mechanical refactoring. That lets us
              reach a working prototype in days instead of weeks. But nothing ships on autopilot: every module is reviewed,
              tested and signed off by a named engineer who owns it.
            </p>
            <ul className="mt-8 space-y-3">
              {["Security and licence checks on AI-generated code", "Human review of business logic, edge cases and data protection", "A clear record of what was AI-assisted, on request"].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-2.5 h-2 w-2 shrink-0 rotate-45 bg-ember" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Engagement models */}
      <section className="ground-sand section">
        <div className="shell">
          <p className="label text-accent">Engagement models</p>
          <h2 className="display display-lg mt-5 max-w-3xl">Pay for the risk you actually have.</h2>
          <p className="lede mt-6 max-w-2xl text-soft">
            We choose the model together during Discovery, and it can change as the work changes. A fixed-price prototype
            often becomes a capped product build, then a managed service.
          </p>
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {engagementModels.map((m, i) => (
              <div key={m.name} className="rise rounded-[1.5rem] border border-line bg-sand-2 p-8">
                <div className="flex items-baseline justify-between">
                  <p className="label text-soft">{m.fit}</p>
                  <p className="label text-accent">0{i + 1}</p>
                </div>
                <h3 className="display display-sm mt-6">{m.name}</h3>
                <p className="mt-3 text-soft">{m.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality */}
      <section className="ground-night section">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label text-ember">Quality & governance</p>
            <h2 className="display display-md mt-5">What you can expect from us, every week.</h2>
            <Link href="/contact" className="btn btn-ember mt-8">
              Start with a discovery <span className="arrow" aria-hidden>→</span>
            </Link>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-[1.5rem] border border-line-night bg-line-night sm:grid-cols-2 lg:col-span-8">
            {quality.map(([t, b]) => (
              <li key={t} className="bg-night p-7">
                <p className="font-semibold">{t}</p>
                <p className="mt-2 text-[0.95rem] text-bone-soft">{b}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
