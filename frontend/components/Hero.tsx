import Link from "next/link";
import type { ReactNode } from "react";

type HeroProps = { headline: string; subheadline: string; ctaLabel: string; ctaHref: string; image?: ReactNode };
export default function Hero({ headline, subheadline, ctaLabel, ctaHref, image }: HeroProps) {
  return (
    <section className="grid items-center gap-9 border-b border-line py-10 sm:py-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
      <div>
        <div className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-moss"><span className="h-2 w-2 rounded-full bg-moss" />Business operations workspace</div>
        <h1 className="max-w-2xl text-[clamp(2.8rem,6vw,5.4rem)] font-bold leading-[0.98] tracking-[-0.065em] text-ink">{headline}</h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{subheadline}</p>
        <Link href={ctaHref} className="mt-7 inline-flex items-center gap-3 rounded-lg bg-moss px-5 py-3.5 text-sm font-bold text-white transition hover:bg-ink">{ctaLabel}<span aria-hidden="true">→</span></Link>
        <p className="mt-4 text-xs text-muted">Week 2 frontend preview · illustrative data only</p>
      </div>
      {image && <div className="min-w-0">{image}</div>}
    </section>
  );
}
