"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { asset } from "@/lib/asset";
import { useLanguage } from "./LanguageProvider";
import { CountUp } from "./CountUp";
import { site } from "./site";

const HERO_IMAGE = "/albums/avurudu-2026/01.webp";

// Where the (optional) floating dish cut-outs sit around the arch.
const CUTOUT_SPOTS = ["-top-10 -right-8 w-40 sm:-right-16 sm:w-48", "top-1/2 -right-10 w-28 sm:-right-20 sm:w-36", "-bottom-14 right-1/3 w-32 sm:w-40"];

// "11:00 – 19:00" → 11 and 19, so the hours stat can count up too.
const [opensAt, closesAt] = site.hours.split("–").map((h) => parseInt(h));

// Layers move up to `px` pixels against the mouse; JS writes --px/--py (−1…1) onto the figure.
const depth = (px: number) => ({ "--depth": px }) as React.CSSProperties;

// Opening screen: serif headline and booking CTAs beside an arch-framed photo of the dining room.
export function Hero() {
  const { t } = useLanguage();
  const figureRef = useRef<HTMLElement>(null);

  // Mouse depth: frame, seal and cut-outs shift by different amounts, so the arch reads as layered 3D.
  useEffect(() => {
    const figure = figureRef.current;
    const section = figure?.closest("section");
    if (!figure || !section || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let rafId = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        figure.style.setProperty("--px", ((e.clientX / innerWidth) * 2 - 1).toFixed(3));
        figure.style.setProperty("--py", ((e.clientY / innerHeight) * 2 - 1).toFixed(3));
      });
    };
    const onLeave = () => (figure.style.setProperty("--px", "0"), figure.style.setProperty("--py", "0"));
    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(rafId);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, []);
  const scene = t.scenes[0];

  return (
    <section className="px-4 pt-32 pb-20 sm:px-12 lg:pt-40 lg:pb-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div data-reveal="stagger" className="text-center lg:text-left">
          <p className="ornament font-label text-[11px] font-bold tracking-[0.35em] text-crimson uppercase lg:justify-start lg:before:hidden">
            {scene.kicker}
          </p>
          <h1 className="mt-6 font-display text-5xl leading-[0.98] font-bold tracking-tight text-cream sm:text-7xl lg:text-[5.5rem]">
            {scene.title}
            <span className="text-glow mt-1 block font-script text-[1.15em] font-bold">{scene.accent}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-cream/85 lg:mx-0">{scene.text}</p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <Link href="/#book" className="btn btn-primary">
              {t.hero.book}
            </Link>
            <Link href="/menu/" className="btn btn-outline">
              {t.hero.menu} →
            </Link>
          </div>

          {/* Social proof and hours at a glance. Each stat rises in turn, then its numbers count up. */}
          <dl className="mt-12 flex justify-center divide-x divide-white/10 border-t border-white/10 pt-6 lg:justify-start">
            <div data-reveal="up" style={{ "--d": "500ms" } as React.CSSProperties} className="pr-6 sm:pr-8">
              <dt className="font-label text-[11px] font-bold tracking-[0.25em] text-cream/85 uppercase">Google</dt>
              <dd className="mt-1 font-display text-2xl font-bold text-cream">
                <CountUp value={site.google.rating} decimals={1} delay={650} /> <span className="text-base text-crimson">★</span>
              </dd>
            </div>
            <div data-reveal="up" style={{ "--d": "650ms" } as React.CSSProperties} className="px-6 sm:px-8">
              <dt className="font-label text-[11px] font-bold tracking-[0.25em] text-cream/85 uppercase">{t.visit.hours}</dt>
              <dd className="mt-1 font-display text-2xl font-bold text-cream">
                <CountUp value={opensAt} delay={800} /> – <CountUp value={closesAt} delay={800} />
              </dd>
            </div>
            <div data-reveal="up" style={{ "--d": "800ms" } as React.CSSProperties} className="pl-6 sm:pl-8">
              <dt className="font-label text-[11px] font-bold tracking-[0.25em] text-cream/85 uppercase">{t.hero.lunch}</dt>
              <dd className="mt-1 font-display text-2xl font-bold text-cream">
                <CountUp value={site.buffet.adult} delay={950} /> <span className="text-base text-cream/80">kr</span>
              </dd>
            </div>
          </dl>
        </div>

        <figure ref={figureRef} data-reveal="right" style={{ "--d": "200ms" } as React.CSSProperties} className="relative mx-auto w-full max-w-[26rem]">
          {/* Offset hairline frame behind the arch; drifts further than the arch as the mouse moves (depth). */}
          <div aria-hidden="true" className="depth absolute inset-0" style={depth(-14)}>
            <span className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-full border border-crimson/40" />
          </div>
          <div data-tilt data-reveal="clip" style={{ "--d": "350ms" } as React.CSSProperties} className="group relative aspect-[4/5] overflow-hidden rounded-t-full border border-white/10">
            {site.heroVideo ? (
              <video
                src={asset(site.heroVideo)}
                poster={asset(HERO_IMAGE)}
                autoPlay
                muted
                loop
                playsInline
                aria-hidden="true"
                className="parallax size-full object-cover"
              />
            ) : (
              // Slow cinematic push-in on the still photo.
              <div className="kenburns size-full">
                <img
                  src={asset(HERO_IMAGE)}
                  alt=""
                  fetchPriority="high"
                  className="parallax size-full object-cover transition duration-1000 ease-out group-hover:scale-105"
                />
              </div>
            )}
            <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
          </div>
          {/* Dish cut-outs floating around the arch, each at its own depth. */}
          {site.cutouts.slice(0, 3).map((src, i) => (
            <div key={src} aria-hidden="true" className={`depth pointer-events-none absolute ${CUTOUT_SPOTS[i]}`} style={depth(28 + i * 12)}>
              <div data-reveal="zoom" style={{ "--d": `${900 + i * 200}ms` } as React.CSSProperties}>
                <img
                  src={asset(src)}
                  alt=""
                  style={{ animationDelay: `${-i * 2}s` }}
                  className="float-dish w-full drop-shadow-[0_24px_30px_rgb(0_0_0/0.6)]"
                />
              </div>
            </div>
          ))}
          {/* Slowly rotating seal. */}
          <div className="depth absolute -bottom-8 -left-6 sm:-left-10" style={depth(22)}>
            <div data-reveal="zoom" style={{ "--d": "1100ms" } as React.CSSProperties} className="relative grid size-32 place-items-center rounded-full border border-crimson/30 bg-ink">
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
          </div>
        </figure>
      </div>
    </section>
  );
}
