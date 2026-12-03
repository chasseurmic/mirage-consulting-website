import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import LoopVideo from "@/components/ui/LoopVideo";
import CallToAction from "@/components/ui/CallToAction";
import MirageCity from "@/components/demos/MirageCity";
import QuestDemo from "@/components/demos/QuestDemo";
import AgentPipeline from "@/components/demos/AgentPipeline";
import { pillars, services, servicesBySlug } from "@/content/services";

// Every part of this page depends on the slug, so there is no shared shell worth prefetching
// across links. All ten pages are still prerendered at build time.
export const instant = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const s = servicesBySlug[slug];
  if (!s) return {};
  return {
    title: s.name,
    description: `${s.kicker} ${s.summary}`.slice(0, 300),
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: `${s.name} | Mirage Consulting`, description: s.kicker, images: [{ url: s.media.image }] },
  };
}

const demoCopy = {
  city: {
    label: "Live demo",
    title: (
      <>
        A digital twin you can <em>orbit.</em>
      </>
    ),
    body: "A generative city rendered in real time with three.js. Hover a tower to inspect it, switch to blueprint, or generate a new one. The same techniques power configurators, twins and showrooms.",
  },
  quest: {
    label: "Playable demo",
    title: (
      <>
        Try a season of <em>onboarding.</em>
      </>
    ),
    body: "Quests, XP, levels, badges and a team leaderboard: the core loop of a gamified sales-onboarding programme, in miniature.",
  },
  agent: {
    label: "How an agent works",
    title: (
      <>
        From inbox to ERP, with a human <em>in the loop.</em>
      </>
    ),
    body: "",
  },
};

export default async function ServicePage(props: PageProps<"/services/[slug]">) {
  const { slug } = await props.params;
  const s = servicesBySlug[slug];
  if (!s) notFound();

  const related = s.related.map((r) => servicesBySlug[r]).filter(Boolean);
  const pos = services.findIndex((x) => x.slug === s.slug);
  const next = services[(pos + 1) % services.length];

  return (
    <>
      {/* Hero */}
      <section className="ground-night grain relative isolate flex min-h-[92svh] items-end overflow-hidden">
        {s.media.video ? (
          <LoopVideo src={s.media.video} poster={s.media.image} rootMargin="0px" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-70" />
        ) : (
          <Image src={s.media.image} alt={s.media.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-60" />
        )}
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/70 to-night/30" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_0%_100%,rgb(12_10_9/.9),transparent_60%)]" />

        <div className="shell pb-16 pt-36">
          <nav aria-label="Breadcrumb" className="label fade-in flex flex-wrap items-center gap-2 text-bone-faint">
            <Link href="/services" className="hover:text-bone">
              Capabilities
            </Link>
            <span>/</span>
            <span className="text-ember">
              {pillars[s.pillar].name} · {s.index}
            </span>
          </nav>
          <h1 className="display display-lg kinetic mt-6 max-w-5xl">
            <span className="line">
              <span>{s.name}</span>
            </span>
          </h1>
          <p className="lede fade-in mt-6 max-w-2xl text-bone" style={{ ["--d" as string]: "400ms" }}>
            {s.kicker}
          </p>
          <div className="fade-in mt-12 grid gap-px overflow-hidden rounded-[1.25rem] border border-line-night bg-line-night sm:grid-cols-3" style={{ ["--d" as string]: "600ms" }}>
            {s.outcomes.map((o, i) => (
              <div key={o} className="bg-night/75 p-5 backdrop-blur">
                <p className="label text-ember">0{i + 1}</p>
                <p className="mt-2 text-[0.98rem] leading-snug">{o}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Summary + capabilities */}
      <section className="ground-sand section">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="label text-accent">What we do</p>
              <p className="mt-5 text-[1.3rem] font-medium leading-snug tracking-[-0.01em] sm:text-[1.45rem]">{s.summary}</p>
              <Link href="/contact" className="btn btn-ink mt-8">
                Talk to us about {s.short} <span className="arrow" aria-hidden>→</span>
              </Link>
            </div>
          </div>
          <ol className="grid gap-px overflow-hidden rounded-[1.5rem] border border-line-sand bg-line-sand sm:grid-cols-2 lg:col-span-8">
            {s.capabilities.map((c, i) => (
              <li key={c.title} className="rise bg-sand p-7">
                <p className="label text-soft">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="display mt-4 text-[1.35rem] leading-tight tracking-[-0.02em]">{c.title}</h2>
                <p className="mt-3 text-[0.98rem] text-soft">{c.body}</p>
              </li>
            ))}
            {s.capabilities.length % 2 === 1 && (
              <li className="hidden bg-sand-2 p-7 sm:flex sm:flex-col sm:justify-end">
                <p className="label text-accent">Next step</p>
                <p className="mt-3 text-[0.98rem] text-soft">Every engagement starts with a short, fixed-price discovery. No lock-in.</p>
                <Link href="/approach" className="mt-4 text-accent link-underline">
                  How we work →
                </Link>
              </li>
            )}
          </ol>
        </div>
      </section>

      {/* Demo */}
      {s.demo && (
        <section className="ground-night section">
          <div className="shell">
            {s.demo === "agent" ? (
              <AgentPipeline
                mode="auto"
                intro={
                  <>
                    <p className="label text-ember">{demoCopy.agent.label}</p>
                    <h2 className="display display-lg mb-10 mt-5">{demoCopy.agent.title}</h2>
                  </>
                }
              />
            ) : (
              <>
                <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
                  <div className="lg:col-span-7">
                    <p className="label text-ember">{demoCopy[s.demo].label}</p>
                    <h2 className="display display-lg mt-5">{demoCopy[s.demo].title}</h2>
                  </div>
                  <p className="lede text-bone-soft lg:col-span-5">{demoCopy[s.demo].body}</p>
                </div>
                {s.demo === "city" ? <MirageCity className="mt-12 h-[min(74svh,44rem)] min-h-[26rem]" /> : <QuestDemo className="mt-12" />}
              </>
            )}
          </div>
        </section>
      )}

      {/* Use cases */}
      <section className="ground-night-2 section">
        <div className="shell">
          <p className="label text-ember">Where it pays off</p>
          <h2 className="display display-lg mt-5 max-w-3xl">Typical engagements</h2>
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {s.useCases.map((u, i) => (
              <article key={u.title} className="rise group relative overflow-hidden rounded-[1.5rem] border border-line-night bg-night p-7 sm:p-8">
                <span className="display pointer-events-none absolute -right-2 -top-6 text-[7rem] text-night-3 transition-colors duration-500 group-hover:text-ember/15">
                  {i + 1}
                </span>
                <p className="label relative text-bone-faint">{u.sector}</p>
                <h3 className="display display-sm relative mt-4">{u.title}</h3>
                <p className="relative mt-3 max-w-md text-bone-soft">{u.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm text-bone-faint">Illustrative engagement types. References available on request.</p>
        </div>
      </section>

      {/* Deliverables + stack */}
      <section className="ground-sand-2 section">
        <div className="shell grid gap-14 lg:grid-cols-2">
          <div>
            <p className="label text-accent">What you get</p>
            <ul className="mt-6 border-t border-line">
              {s.deliverables.map((d) => (
                <li key={d} className="flex items-center gap-4 border-b border-line py-4 text-[1.05rem]">
                  <span className="h-2 w-2 shrink-0 rotate-45 bg-ember-ink" aria-hidden />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label text-accent">{s.stackLabel ?? "Technologies we use"}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {s.stack.map((t) => (
                <li key={t} className="rounded-full border border-line px-4 py-2 text-[0.95rem]">
                  {t}
                </li>
              ))}
            </ul>
            <p className="label mt-12 text-accent">How an engagement runs</p>
            <ol className="mt-6 space-y-5">
              {s.journey.map((j, i) => (
                <li key={j.name} className="grid grid-cols-[2.5rem_1fr] gap-3">
                  <span className="display flex h-10 w-10 items-center justify-center rounded-full bg-ink text-[0.95rem] text-sand">{i + 1}</span>
                  <span>
                    <span className="block font-semibold">{j.name}</span>
                    <span className="block text-soft">{j.body}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="ground-sand section">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label text-accent">Questions</p>
            <h2 className="display display-md mt-5">What clients ask first</h2>
          </div>
          <div className="border-t border-line lg:col-span-8">
            {s.faqs.map((f) => (
              <details key={f.q} className="faq group border-b border-line">
                <summary className="flex items-center justify-between gap-6 py-6 text-[1.15rem] font-medium">
                  {f.q}
                  <span className="plus flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-xl leading-none">+</span>
                </summary>
                <p className="measure pb-7 text-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            }),
          }}
        />
      </section>

      {/* Related */}
      <section className="ground-night section">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="label text-ember">Works well with</p>
              <h2 className="display display-md mt-5">Related capabilities</h2>
            </div>
            <Link href={`/services/${next.slug}`} className="btn btn-ghost">
              Next: {next.short} <span className="arrow" aria-hidden>→</span>
            </Link>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} href={`/services/${r.slug}`} className="group relative flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-[1.5rem] border border-line-night">
                <Image src={r.media.image} alt={r.media.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover opacity-60 transition-transform duration-[1.2s] group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-night via-night/60 to-transparent" />
                <span className="relative p-6">
                  <span className="label text-ember">
                    {pillars[r.pillar].name} · {r.index}
                  </span>
                  <span className="display display-sm mt-3 block">{r.name}</span>
                  <span className="mt-2 block text-[0.95rem] text-bone-soft">{r.kicker}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
