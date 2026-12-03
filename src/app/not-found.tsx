import Link from "next/link";
import Image from "next/image";

export default function NotFound() {
  return (
    <section className="ground-night grain relative isolate flex min-h-svh items-center overflow-hidden">
      <Image src="/media/hero-dunes.webp" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-30" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-night/70 via-night/50 to-night" />
      <div className="shell py-32 text-center">
        <div aria-hidden className="relative mx-auto inline-block select-none">
          <p className="display text-[clamp(7rem,24vw,18rem)] leading-[0.8] text-bone">404</p>
          <p
            className="display haze-text text-[clamp(7rem,24vw,18rem)] leading-[0.8] text-ember"
            style={{
              transform: "scaleY(-1)",
              maskImage: "linear-gradient(to top, rgb(0 0 0 / .55), transparent 70%)",
              WebkitMaskImage: "linear-gradient(to top, rgb(0 0 0 / .55), transparent 70%)",
              filter: "blur(1.5px)",
            }}
          >
            404
          </p>
        </div>
        <h1 className="display display-md mx-auto mt-6 max-w-[18ch]">
          This one really was a <em className="shimmer">mirage.</em>
        </h1>
        <p className="lede mx-auto mt-5 max-w-xl text-bone-soft">
          The page you&apos;re looking for isn&apos;t here. Perhaps it never was. Here&apos;s what is real:
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-ember">
            Back to solid ground <span className="arrow" aria-hidden>→</span>
          </Link>
          <Link href="/services" className="btn btn-ghost">
            Capabilities
          </Link>
          <Link href="/contact" className="btn btn-ghost">
            Contact
          </Link>
        </div>
      </div>
    </section>
  );
}
