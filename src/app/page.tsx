import Link from "next/link";
import Image from "next/image";
import HeroMirage from "@/components/home/HeroMirage";
import ScrollWords from "@/components/home/ScrollWords";
import CapabilityRail from "@/components/home/CapabilityRail";
import HubClocks from "@/components/home/HubClocks";
import IndustryList from "@/components/home/IndustryList";
import MirageCity from "@/components/demos/MirageCity";
import QuestDemo from "@/components/demos/QuestDemo";
import AgentPipeline from "@/components/demos/AgentPipeline";
import LoopVideo from "@/components/ui/LoopVideo";
import CallToAction from "@/components/ui/CallToAction";
import { engagementModels, process, stackGroups } from "@/content/site";

export default function Home() {
  const stackA = [...stackGroups[0].items, ...stackGroups[1].items];
  const stackB = [...stackGroups[2].items, ...stackGroups[3].items];

  return (
    <>
      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="ground-night grain relative isolate h-svh min-h-[42rem] overflow-hidden">
        <HeroMirage src="/media/hero-dunes.mp4" srcSmall="/media/hero-dunes-sm.mp4" poster="/media/hero-dunes.webp" />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_10%_85%,rgb(12_10_9/.85),transparent_62%)]" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-night to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-night/70 to-transparent" />

        <div className="shell relative z-10 flex h-full flex-col justify-end pb-[clamp(2rem,7vh,5rem)] pt-32">
          <p className="label fade-in text-bone" style={{ ["--d" as string]: "100ms" }}>
            <span className="text-ember">◆</span>&nbsp; Software · Applied AI · 3D &amp; XR · Gamification
          </p>
          <h1 className="display display-xl kinetic mt-6 max-w-[14ch]">
            <span className="line">
              <span style={{ ["--i" as string]: 0 }}>We make</span>
            </span>
            <span className="line">
              <span style={{ ["--i" as string]: 1 }}>
                the <em className="shimmer">mirage</em>
              </span>
            </span>
            <span className="line">
              <span style={{ ["--i" as string]: 2 }}>real.</span>
            </span>
          </h1>
          <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <p className="lede fade-in max-w-xl text-bone-soft" style={{ ["--d" as string]: "600ms" }}>
              We design, build and run the software, AI and immersive experiences that turn a vision on the horizon into
              something your customers and teams use every day.
            </p>
            <div className="fade-in flex flex-wrap gap-3" style={{ ["--d" as string]: "800ms" }}>
              <Link href="/contact" className="btn btn-ember">
                Start a project <span className="arrow" aria-hidden>→</span>
              </Link>
              <Link href="/services" className="btn btn-ghost backdrop-blur-sm">
                Explore capabilities
              </Link>
            </div>
          </div>
          <div className="mt-12 hidden items-center justify-between border-t border-line-night pt-5 sm:flex">
            <p className="label text-bone-faint">25.35° N · 55.42° E · Sharjah, UAE</p>
            <p className="label text-bone-faint">Move your cursor and the air bends</p>
            <p className="label flex items-center gap-2 text-bone-faint">
              Scroll
              <span className="inline-block h-4 w-px bg-ember" style={{ animation: "pulse-dot 1.8s ease-in-out infinite" }} />
            </p>
          </div>
        </div>
      </section>

      {/* ── Manifesto ──────────────────────────────────────── */}
      <section className="ground-night section">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="label text-ember">The idea</p>
            <p className="mt-4 max-w-[16rem] text-[0.95rem] text-bone-soft">
              A mirage is light bending over hot sand: a picture of something that isn&apos;t there yet.
            </p>
          </div>
          <ScrollWords
            className="display display-md lg:col-span-9"
            text="Every transformation starts as a *mirage*, a vision on the horizon that looks close, then keeps moving away. We are the engineers who walk out to it, measure it and build it for *real:* software that ships, AI that works inside real processes, and experiences people come back to."
          />
        </div>
        <div className="shell mt-20">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[1.5rem] border border-line-night bg-line-night lg:grid-cols-4">
          {[
            ["10", "capabilities, one accountable team"],
            ["3", "hubs: UAE, Europe and Nepal"],
            ["4", "phases from discovery to operation"],
            ["100%", "of code and IP owned by you"],
          ].map(([n, t]) => (
            <div key={t} className="bg-night p-6 sm:p-8">
              <p className="display text-[clamp(2.4rem,4vw,3.6rem)] text-ember">{n}</p>
              <p className="mt-2 text-[0.95rem] text-bone-soft">{t}</p>
            </div>
          ))}
          </div>
        </div>
      </section>

      {/* ── Capabilities rail ─────────────────────────────── */}
      <CapabilityRail />

      {/* ── 3D ─────────────────────────────────────────────── */}
      <section className="ground-night section relative isolate overflow-hidden">
        <LoopVideo src="/media/voxels.mp4" poster="/media/voxels.webp" className="absolute inset-x-0 top-0 -z-10 h-[70svh] w-full object-cover opacity-35" />
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[70svh] bg-gradient-to-b from-night via-night/40 to-night" />
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="label rise text-ember">3D · XR · Real-time</p>
              <h2 className="display display-lg rise mt-5">
                Worlds you can <em>walk into.</em>
              </h2>
            </div>
            <div className="rise-late lg:col-span-5">
              <p className="lede text-bone-soft">
                Configurators, digital twins, virtual showrooms and XR training: real-time 3D that runs in an ordinary
                browser and connects to live data. Like the city below: generated, inspectable, and yours to orbit.
              </p>
              <Link href="/services/3d-xr" className="mt-6 inline-flex items-center gap-2 text-ember link-underline">
                3D, XR & real-time experiences →
              </Link>
            </div>
          </div>
          <MirageCity className="mt-14 h-[min(78svh,46rem)] min-h-[28rem]" />
          <div className="mt-6 grid gap-px overflow-hidden rounded-[1.5rem] border border-line-night bg-line-night sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Product configurators", "Options, materials and price update live and flow straight into the order."],
              ["Digital twins", "Buildings and plants in 3D, fed with live operational data."],
              ["Virtual showrooms", "Launches and off-plan sales, opened from a link."],
              ["AR / VR training", "Procedures practised safely, with scores for trainers."],
            ].map(([t, b]) => (
              <div key={t} className="bg-night p-6">
                <p className="font-semibold">{t}</p>
                <p className="mt-2 text-[0.92rem] text-bone-soft">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Gamification ──────────────────────────────────── */}
      <section className="ground-sand section">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="label rise text-accent">Gamification & serious games</p>
              <h2 className="display display-lg rise mt-5">
                Play is a serious <em>interface.</em>
              </h2>
            </div>
            <div className="rise-late lg:col-span-6">
              <p className="lede text-soft">
                Quests, levels, streaks and leaderboards, designed around the behaviours that matter to your business and
                measured like any other product. Onboarding people finish, loyalty customers enjoy, training that sticks.
                Try a season below.
              </p>
            </div>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-12">
            <QuestDemo className="lg:col-span-8" />
            <div className="relative min-h-80 overflow-hidden rounded-[1.75rem] lg:col-span-4">
              <LoopVideo src="/media/controller.mp4" poster="/media/controller.webp" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-bone">
                <p className="label text-ember">P.S.</p>
                <p className="mt-2 text-[1.02rem] leading-snug">
                  This website has a quest log too. Look at the bottom-left corner and keep exploring.
                </p>
                <Link href="/services/gamification" className="mt-4 inline-flex text-ember link-underline">
                  Gamification & serious games →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Applied AI (pinned) ───────────────────────────── */}
      <section className="ground-night relative">
        <AgentPipeline
          mode="scroll"
          intro={
            <>
              <p className="label text-ember">Applied AI & agents</p>
              <h2 className="display display-lg mt-5">
                AI that does the work and knows when to <em>ask.</em>
              </h2>
              <Link href="/services/ai" className="mt-6 inline-flex items-center gap-2 text-ember link-underline">
                Applied AI & agents →
              </Link>
            </>
          }
        />
      </section>

      {/* ── How we work ───────────────────────────────────── */}
      <section className="ground-night-2 section">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="label rise text-ember">How we work</p>
              <h2 className="display display-lg rise mt-5">From mirage to production, in four moves.</h2>
            </div>
            <p className="lede rise-late text-bone-soft lg:col-span-5">
              Every engagement starts with something that runs, and is measured against numbers we agree up front. No
              big-bang launches, no black boxes.
            </p>
          </div>

          <ol className="relative mt-16 grid gap-10 md:grid-cols-2 xl:grid-cols-4 xl:gap-6">
            {process.map((p) => (
              <li key={p.step} className="rise relative border-t border-line-night pt-6">
                <span className="absolute -top-[5px] left-0 h-[9px] w-[9px] rotate-45 bg-ember" />
                <p className="label text-bone-faint">
                  {p.step} · {p.time}
                </p>
                <h3 className="display display-sm mt-4">{p.name}</h3>
                <p className="mt-3 text-[0.98rem] text-bone-soft">{p.body}</p>
                <p className="mt-4 text-[0.88rem] text-ember">→ {p.output}</p>
              </li>
            ))}
          </ol>

          <div className="mt-24 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {engagementModels.map((m) => (
              <div key={m.name} className="rise rounded-[1.5rem] border border-line-night bg-night p-6">
                <p className="label text-bone-faint">{m.fit}</p>
                <p className="display display-sm mt-4">{m.name}</p>
                <p className="mt-3 text-[0.95rem] text-bone-soft">{m.body}</p>
              </div>
            ))}
          </div>
          <Link href="/approach" className="btn btn-ghost mt-10">
            Our approach in detail <span className="arrow" aria-hidden>→</span>
          </Link>
        </div>
      </section>

      {/* ── Stack marquee ─────────────────────────────────── */}
      <section className="ground-night border-y border-line-night py-14" aria-label="Technologies we work with">
        <p className="shell label mb-8 text-bone-faint">Fluent in the stack you already have</p>
        {[stackA, stackB].map((row, r) => (
          <div key={r} className="marquee overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
            <div className={`marquee-track ${r ? "reverse" : ""}`} style={{ ["--dur" as string]: r ? "55s" : "48s" }}>
              {[...row, ...row].map((t, i) => (
                <span key={i} className="display mx-6 flex items-center gap-6 text-[clamp(1.6rem,3vw,2.6rem)] text-bone/85">
                  {t}
                  <span className="h-2 w-2 rotate-45 bg-ember/70" aria-hidden />
                </span>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* ── Industries ────────────────────────────────────── */}
      <section className="ground-sand section">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="label rise text-accent">Industries</p>
              <h2 className="display display-lg rise mt-5">Fluent in the businesses we serve.</h2>
            </div>
            <div className="rise-late lg:col-span-5">
              <div className="flex items-start gap-4">
                <Image src="/media/world.webp" alt="" width={96} height={54} className="mt-1 rounded-md object-cover" />
                <p className="text-soft">
                  We grew up inside a commodity trading group. We know what a letter of credit, a bill of lading and a
                  margin call feel like from the inside, and we bring that operational sense to every sector.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-14">
            <IndustryList />
          </div>
        </div>
      </section>

      {/* ── Footprint ─────────────────────────────────────── */}
      <section className="ground-night section relative isolate overflow-hidden">
        <LoopVideo src="/media/dubai.mp4" poster="/media/dubai.webp" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-45" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-night via-night/50 to-night" />
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="label rise text-ember">Footprint</p>
              <h2 className="display display-lg rise mt-5">
                Headquartered in the UAE. Awake in three time zones.
              </h2>
            </div>
            <p className="lede rise-late text-bone-soft lg:col-span-5">
              Client leadership in the Emirates, architecture and delivery management in Europe, engineering in Nepal.
              Your project moves while you sleep, and someone senior is always in your hours.
            </p>
          </div>
          <div className="mt-14">
            <HubClocks />
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
