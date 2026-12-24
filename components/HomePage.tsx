"use client";

import { Atmosphere } from "@/components/Atmosphere";
import { Backdrop } from "@/components/Backdrop";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Hud } from "@/components/Hud";
import { useLanguage } from "@/components/LanguageProvider";
import { Marquee } from "@/components/Marquee";
import { PageTransition } from "@/components/PageTransition";
import { Scene } from "@/components/Scene";
import { CountUp } from "@/components/CountUp";
import { site } from "@/components/site";
import type { Album } from "@/lib/album-types";
import Link from "next/link";
import { BookingSection } from "@/components/BookingSection";
import { GallerySection } from "@/components/GallerySection";
import { MapSection } from "@/components/MapSection";
import { OpeningHours } from "@/components/OpeningHours";
import { ReviewsSection } from "@/components/ReviewsSection";

const tile = "tile rounded-sm border border-white/10 bg-white/[0.03] p-4";
const tileLabel = "font-label text-[11px] font-bold tracking-[0.25em] text-cream/80 uppercase";

export function HomePage({ albums }: { albums: Album[] }) {
  const { t } = useLanguage();
  // The first scene's copy lives in the hero; the rest are the editorial chapters below it.
  const [, ...scenes] = t.scenes;

  const chapters = [
    {
      image: "/albums/avurudu-2026/04.webp",
      extra: (
        <Link href="/menu/" className="btn btn-outline mt-8 max-lg:mx-auto max-lg:flex max-lg:w-fit">
          {t.menuPage.viewMenu} →
        </Link>
      ),
    },
    {
      image: "/albums/christmas-2025/02.webp",
      reverse: true,
      arch: true,
      extra: (
        <dl className="mx-auto mt-8 grid max-w-md grid-cols-2 gap-3 lg:mx-0">
          {[
            { label: t.lunch.adults, price: site.buffet.adult, drink: site.buffet.adultWithDrink },
            { label: t.lunch.kids, price: site.buffet.kid, drink: site.buffet.kidWithDrink },
          ].map((row) => (
            <div key={row.label} className={tile}>
              <dt className={tileLabel}>{row.label}</dt>
              <dd className="mt-1 font-display text-3xl font-bold text-cream">
                <CountUp value={row.price} />
                <span className="ml-1 text-sm font-medium text-cream/80">kr</span>
              </dd>
              <dd className="mt-1 text-xs text-blush">
                {row.drink} kr {t.lunch.withDrink}
              </dd>
            </div>
          ))}
        </dl>
      ),
    },
    {
      image: "/albums/opening-night/01.webp",
      below: <OpeningHours compact />,
      extra: (
        <div className="mx-auto mt-8 max-w-md space-y-4 lg:mx-0 lg:max-w-none">
          <dl className="grid gap-3 text-sm sm:grid-cols-2">
            <div className={tile}>
              <dt className={tileLabel}>{t.visit.address}</dt>
              <dd className="mt-1">
                <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="link-underline text-cream hover:text-crimson">
                  {site.address}
                </a>
              </dd>
            </div>
            <div className={tile}>
              <dt className={tileLabel}>{t.visit.email}</dt>
              <dd className="mt-1">
                <a href={`mailto:${site.email}`} className="link-underline text-cream hover:text-crimson">
                  {site.email}
                </a>
              </dd>
            </div>
          </dl>
          <div className="flex justify-center gap-2 lg:justify-start">
            {site.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/15 px-4 py-2 font-label text-[11px] font-bold tracking-[0.2em] text-cream/85 uppercase transition hover:border-crimson hover:text-crimson"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      ),
    },
  ];

  return (
    <>
      <Backdrop />
      <Atmosphere />
      <Header />
      <Hud />

      <PageTransition>
        <main>
          <Hero />
          <Marquee />
          {scenes.map((scene, i) => {
            const { extra, ...chapter } = chapters[i];
            return (
              <Scene key={i} {...scene} {...chapter}>
                {extra}
              </Scene>
            );
          })}
          <GallerySection albums={albums} />
          <ReviewsSection />
          <BookingSection />
          <MapSection />
        </main>
        <Footer />
      </PageTransition>
    </>
  );
}
