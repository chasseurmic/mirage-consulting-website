import type { Metadata } from "next";
import Logo, { Mark } from "@/components/brand/Logo";
import { ShimmerWordmark, logoConcepts, type LogoVariant } from "@/components/brand/marks";
import { LOGO_VARIANT } from "@/content/brand";

// Internal page: logo proposals for the client to choose from. Not indexed, not in the sitemap.

export const metadata: Metadata = {
  title: "Proposte di logo",
  robots: { index: false, follow: false },
};

function Hero({ id, tone }: { id: LogoVariant; tone: "night" | "sand" }) {
  const color = tone === "night" ? "text-ember" : "text-ink";
  if (id === "shimmer") return <ShimmerWordmark className={`h-auto w-[78%] ${tone === "night" ? "text-bone" : "text-ink"}`} />;
  return <Mark variant={id} className={`h-[58%] w-auto ${color}`} />;
}

export default function BrandPage() {
  return (
    <>
      <section className="ground-night grain relative isolate overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_120%,rgb(255_106_43/.22),transparent_60%)]" />
        <div className="shell pb-16 pt-40 sm:pt-48">
          <p className="label fade-in text-ember">Brand · pagina interna, non indicizzata</p>
          <h1 className="display display-xl kinetic mt-6 max-w-[14ch]">
            <span className="line">
              <span style={{ ["--i" as string]: 0 }}>Cinque proposte</span>
            </span>
            <span className="line">
              <span style={{ ["--i" as string]: 1 }}>
                di <em>logo.</em>
              </span>
            </span>
          </h1>
          <p className="lede fade-in mt-8 max-w-2xl text-bone-soft" style={{ ["--d" as string]: "500ms" }}>
            Tutte partono dall&apos;idea del nome: il miraggio, la luce che si piega sulla sabbia calda e mostra qualcosa che
            ancora non c&apos;è. Scegline una e cambierà ovunque (header, footer, favicon, icona per smartphone e immagine
            di condivisione social) modificando un solo valore.
          </p>
          <p className="fade-in mt-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-line-night bg-night-2 px-4 py-2 font-mono text-[0.82rem] text-bone-soft" style={{ ["--d" as string]: "650ms" }}>
            src/content/brand.ts → LOGO_VARIANT = <span className="text-ember">&quot;{LOGO_VARIANT}&quot;</span>
            <span className="text-bone-faint">(attivo ora)</span>
          </p>

          <nav aria-label="Proposte" className="fade-in mt-14 grid grid-cols-2 gap-3 sm:grid-cols-5" style={{ ["--d" as string]: "800ms" }}>
            {logoConcepts.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="group flex aspect-square flex-col items-center justify-center gap-4 rounded-[1.25rem] border border-line-night bg-night-2 p-5 transition-colors hover:border-ember"
              >
                <span className="flex h-16 w-full items-center justify-center">
                  {c.id === "shimmer" ? <ShimmerWordmark className="h-auto w-full text-bone" /> : <Mark variant={c.id} className="h-16 w-16 text-ember" />}
                </span>
                <span className="label text-bone-soft group-hover:text-bone">
                  {c.letter} · {c.name}
                </span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {logoConcepts.map((c, i) => (
        <section key={c.id} id={c.id} className={`${i % 2 ? "ground-night-2" : "ground-night"} scroll-mt-20 py-[clamp(4rem,8vw,7rem)]`}>
          <div className="shell">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-5">
                <p className="label text-ember">
                  Proposta {c.letter}
                  {c.id === LOGO_VARIANT && <span className="ml-3 rounded-full bg-ember px-2.5 py-1 text-night">attiva</span>}
                </p>
                <h2 className="display display-lg mt-4">{c.name}</h2>
              </div>
              <p className="lede text-bone-soft lg:col-span-7">{c.idea}</p>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-2">
              <div className={`flex aspect-[4/3] items-center justify-center rounded-[1.5rem] bg-night-3 ${c.id !== "voxel" ? "haze" : ""}`}>
                <Hero id={c.id} tone="night" />
              </div>
              <div className="flex aspect-[4/3] items-center justify-center rounded-[1.5rem] bg-sand">
                <Hero id={c.id} tone="sand" />
              </div>
            </div>

            <div className="mt-4 grid gap-4 lg:grid-cols-3">
              <div className="flex min-h-40 items-center justify-center rounded-[1.5rem] border border-line-night bg-night p-8">
                <Logo variant={c.id} size="lg" markClassName="h-14 w-14 text-ember" />
              </div>
              <div className="ground-sand flex min-h-40 items-center justify-center rounded-[1.5rem] p-8">
                <Logo variant={c.id} size="lg" markClassName="h-14 w-14 text-ember-ink" />
              </div>
              <div className="flex min-h-40 items-end justify-center gap-6 rounded-[1.5rem] border border-line-night bg-night p-8">
                {[64, 40, 24, 16].map((px) => (
                  <span key={px} className="flex flex-col items-center gap-3">
                    <span className="flex items-center justify-center rounded-[22%] bg-night-3" style={{ width: px * 1.25, height: px * 1.25 }}>
                      <Mark variant={c.id} className="text-ember" style={{ width: px, height: px }} />
                    </span>
                    <span className="font-mono text-[0.7rem] text-bone-faint">{px}px</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              <div>
                <p className="label text-bone-faint">Perché funziona</p>
                <ul className="mt-4 space-y-2.5">
                  {c.why.map((w) => (
                    <li key={w} className="flex items-start gap-3">
                      <span className="mt-2.5 h-2 w-2 shrink-0 rotate-45 bg-ember" aria-hidden />
                      {w}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="label text-bone-faint">Da tenere presente</p>
                <p className="mt-4 text-bone-soft">{c.watch}</p>
                <p className="mt-6 inline-flex rounded-full border border-line-night px-4 py-2 font-mono text-[0.82rem] text-bone-soft">
                  LOGO_VARIANT = <span className="ml-1 text-ember">&quot;{c.id}&quot;</span>
                </p>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="ground-sand section">
        <div className="shell">
          <p className="label text-accent">Nel contesto</p>
          <h2 className="display display-lg mt-5 max-w-3xl">Come appare nell&apos;header e nel browser.</h2>

          <div className="mt-12 space-y-3">
            {logoConcepts.map((c) => (
              <div key={c.id} className="ground-night flex items-center justify-between gap-6 rounded-2xl px-6 py-4">
                <Logo variant={c.id} />
                <div className="hidden items-center gap-7 text-[0.95rem] text-bone-soft md:flex">
                  <span>Capabilities</span>
                  <span>Approach</span>
                  <span>Industries</span>
                  <span>About</span>
                  <span className="btn btn-ember !px-4 !py-2 text-[0.9rem]">Start a project</span>
                </div>
                <span className="label text-bone-faint md:hidden">{c.letter}</span>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl bg-sand-3 p-4">
              <div className="flex flex-wrap gap-2">
                {logoConcepts.map((c) => (
                  <span key={c.id} className="flex min-w-0 items-center gap-2 rounded-t-lg bg-sand px-3 py-2 text-[0.82rem]">
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] bg-night">
                      <Mark variant={c.id} className="text-ember" style={{ width: 13, height: 13 }} />
                    </span>
                    <span className="truncate">Mirage Consulting</span>
                  </span>
                ))}
              </div>
              <p className="mt-4 text-sm text-soft">Favicon nelle schede del browser (A → E). Per E si usa la M della proposta A.</p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-line">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/opengraph-image" alt="Anteprima dell'immagine di condivisione social" className="block w-full" />
              <p className="bg-sand-2 px-4 py-3 text-sm text-soft">Immagine per LinkedIn, WhatsApp e social: si aggiorna da sola con il logo scelto.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
