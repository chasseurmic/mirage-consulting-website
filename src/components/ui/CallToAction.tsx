import Link from "next/link";
import LoopVideo from "@/components/ui/LoopVideo";
import { site } from "@/content/site";

export default function CallToAction({
  title = (
    <>
      Bring us your <em className="shimmer">mirage</em>.
    </>
  ),
  body = "An idea on the horizon, a process that hurts, a system nobody dares to touch. Tell us about it. You'll talk to someone who can build it, and you'll get an honest view of what it takes.",
}: {
  title?: React.ReactNode;
  body?: string;
}) {
  return (
    <section className="ground-night grain relative isolate overflow-hidden">
      <LoopVideo src="/media/night.mp4" poster="/media/night.webp" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-70" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-night via-night/30 to-night/80" />
      <div className="shell flex min-h-[80svh] flex-col justify-center py-28">
        <p className="label text-ember">Start a project</p>
        <h2 className="display display-xl mt-6 max-w-5xl">{title}</h2>
        <p className="lede mt-8 max-w-2xl text-bone-soft">{body}</p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link href="/contact" className="btn btn-ember">
            Start a project <span className="arrow" aria-hidden>→</span>
          </Link>
          <a href={`mailto:${site.email}`} className="btn btn-ghost">
            {site.email}
          </a>
        </div>
        <p className="label mt-10 text-bone-faint">Reply within one business day · NDA on request</p>
      </div>
    </section>
  );
}
