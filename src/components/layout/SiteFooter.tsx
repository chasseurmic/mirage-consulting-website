import Link from "next/link";
import Logo from "@/components/brand/Logo";
import { Mark } from "@/components/brand/Logo";
import Year from "@/components/ui/Year";
import { services } from "@/content/services";
import { site } from "@/content/site";

export default function SiteFooter() {
  return (
    <footer className="ground-night relative overflow-hidden border-t border-line-night">
      <div className="shell relative pt-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-4">
            <Link href="/" aria-label="Mirage Consulting home">
              <Logo size="lg" markClassName="h-12 w-12 text-ember" />
            </Link>
            <p className="mt-7 max-w-sm text-[0.98rem] text-bone-soft">
              We design, build and run software, applied AI, 3D and gamified experiences from the United Arab Emirates,
              with teams in Europe and Nepal.
            </p>
            <a href={`mailto:${site.email}`} className="mt-7 inline-flex items-center gap-2 text-bone link-underline">
              {site.email}
            </a>
          </div>

          <div className="lg:col-span-3">
            <p className="label text-bone-faint">Capabilities</p>
            <ul className="mt-5 space-y-2.5 text-[0.95rem] text-bone-soft">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="transition-colors hover:text-bone">
                    {s.short}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="label text-bone-faint">Company</p>
            <ul className="mt-5 space-y-2.5 text-[0.95rem] text-bone-soft">
              {[
                ["/services", "All capabilities"],
                ["/approach", "Approach"],
                ["/industries", "Industries"],
                ["/about", "About"],
                ["/contact", "Contact"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="transition-colors hover:text-bone">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="label text-bone-faint">Headquarters</p>
            <p className="mt-5 text-[0.95rem] leading-relaxed text-bone-soft">
              {site.address.line1}
              <br />
              {site.address.city}, {site.address.country}
              <br />
              <span className="text-bone-faint">{site.hours}</span>
            </p>
            <div className="mt-8 rounded-2xl border border-line-night p-5">
              <p className="text-[0.92rem] leading-relaxed text-bone-soft">
                <span className="text-bone">Mirage Consulting</span> is a brand of{" "}
                <a href={site.parent.url} className="text-bone link-underline" target="_blank" rel="noopener">
                  {site.parent.name}
                </a>
                , a UAE group active in commodity trading, technology and digital assets.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line-night py-7 text-[0.82rem] text-bone-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <Year /> {site.parent.name}. Mirage Consulting is a brand of {site.parent.name}.
          </p>
          <p className="label !tracking-[0.12em]">Sharjah · Europe · Nepal</p>
        </div>
      </div>

      {/* Oversized horizon wordmark */}
      <div aria-hidden className="pointer-events-none relative -mt-2 select-none overflow-hidden">
        <div className="shell">
          <div className="display flex items-end gap-[0.12em] whitespace-nowrap text-[min(15vw,14rem)] leading-[0.78] text-night-3" style={{ letterSpacing: "-0.05em" }}>
            <Mark className="mb-[0.08em] h-[0.8em] w-[0.8em] shrink-0 text-night-3" />
            MIRAGE
          </div>
        </div>
      </div>
    </footer>
  );
}
