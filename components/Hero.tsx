"use client";

import Link from "next/link";
import { asset } from "@/lib/asset";
import { useLanguage } from "./LanguageProvider";
import { site } from "./site";

const HERO_IMAGE = "/albums/avurudu-2026/01.webp";

// Opening screen: serif headline and booking CTAs beside an arch-framed photo of the dining room.
export function Hero() {
  const { t, lang } = useLanguage();
  const scene = t.scenes[0];
  const rating = site.google.rating.toLocaleString(lang === "sv" ? "sv-SE" : "en-GB", { minimumFractionDigits: 1 });

  return (
    <section className="px-4 pt-32 pb-20 sm:px-12 lg:pt-40 lg:pb-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div className="reveal text-center lg:text-left">
          <p className="ornament font-label text-[11px] font-bold tracking-[0.35em] text-crimson uppercase lg:justify-start lg:before:hidden">
            {scene.kicker}
          </p>
          <h1 className="mt-6 font-display text-5xl leading-[0.98] font-bold tracking-tight text-cream sm:text-7xl lg:text-[5.5rem]">
            {scene.title}
            <span className="text-glow mt-1 block font-script text-[1.15em] font-bold">{scene.accent}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-cream/70 lg:mx-0">{scene.text}</p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <Link href="/#book" className="btn btn-primary">
              {t.hero.book}
            </Link>
            <Link href="/menu/" className="btn btn-outline">
              {t.hero.menu} →
            </Link>
          </div>

          {/* Social proof and hours at a glance. */}
          <dl className="mt-12 flex justify-center divide-x divide-white/10 border-t border-white/10 pt-6 lg:justify-start">
            <div className="pr-6 sm:pr-8">
              <dt className="font-label text-[10px] font-bold tracking-[0.25em] text-cream/45 uppercase">Google</dt>
              <dd className="mt-1 font-display text-2xl font-bold text-cream">
                {rating} <span className="text-base text-crimson">★</span>
              </dd>
            </div>
            <div className="px-6 sm:px-8">
              <dt className="font-label text-[10px] font-bold tracking-[0.25em] text-cream/45 uppercase">{t.visit.hours}</dt>
              <dd className="mt-1 font-display text-2xl font-bold text-cream">{site.hours.replace(/:00/g, "")}</dd>
            </div>
            <div className="pl-6 sm:pl-8">
              <dt className="font-label text-[10px] font-bold tracking-[0.25em] text-cream/45 uppercase">{t.hero.lunch}</dt>
              <dd className="mt-1 font-display text-2xl font-bold text-cream">
                {site.buffet.adult} <span className="text-base text-cream/50">kr</span>
              </dd>
            </div>
          </dl>
        </div>

        <figure className="reveal relative mx-auto w-full max-w-[26rem] [animation-delay:150ms]">
          {/* Offset hairline frame behind the arch. */}
          <span aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-full border border-crimson/40" />
          <div data-tilt className="group relative aspect-[4/5] overflow-hidden rounded-t-full border border-white/10">
            <img
              src={asset(HERO_IMAGE)}
              alt=""
              fetchPriority="high"
              className="size-full object-cover transition duration-1000 ease-out group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
          </div>
          {/* Slowly rotating seal. */}
          <div className="absolute -bottom-8 -left-6 grid size-32 place-items-center rounded-full border border-crimson/30 bg-ink sm:-left-10">
            <svg viewBox="0 0 100 100" className="absolute inset-0 size-full [animation:seal-spin_24s_linear_infinite]" aria-hidden="true">
              <defs>
                <path id="seal" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
              </defs>
              <text className="fill-cream/70 font-label text-[8.5px] font-bold tracking-[0.22em] uppercase">
                <textPath href="#seal">{t.hero.badge}</textPath>
              </text>
            </svg>
            <span className="font-script text-4xl text-crimson">✦</span>
          </div>
        </figure>
      </div>
    </section>
  );
}
