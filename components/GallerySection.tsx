"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { formatAlbumDate, localized, type Album } from "@/lib/album-types";
import { asset } from "@/lib/asset";
import { useLanguage } from "./LanguageProvider";
import { SectionHeading } from "./SectionHeading";
import { site } from "./site";

// Desktop pins the section and turns vertical scrolling into a sideways glide along the albums.
const PIN_QUERY = "(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)";

// Event albums as one long strip: pinned horizontal scroll on desktop, swipeable row on phones.
export function GallerySection({ albums }: { albums: Album[] }) {
  const { t, lang } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [pinned, setPinned] = useState(false);
  const instagram = site.socials.find((s) => s.label === "Instagram");

  useEffect(() => {
    const mq = matchMedia(PIN_QUERY);
    const update = () => setPinned(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!pinned || !section || !track) return;
    let distance = 0;
    let rafId = 0;

    const render = () => {
      rafId = 0;
      const progress = distance ? Math.min(Math.max(-section.getBoundingClientRect().top / distance, 0), 1) : 0;
      track.style.transform = `translate3d(${-progress * distance}px, 0, 0)`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
    };
    const measure = () => {
      distance = Math.max(track.scrollWidth - innerWidth, 0);
      // Extra height equal to the sideways distance, so one pixel scrolled = one pixel glided.
      section.style.height = `${innerHeight + distance}px`;
      render();
    };
    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(render);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
      section.style.height = "";
      track.style.transform = "";
    };
  }, [pinned, albums.length]);

  return (
    <section ref={sectionRef} id="gallery" className="relative">
      <div className={pinned ? "sticky top-0 flex h-svh flex-col justify-center overflow-hidden pt-16" : "py-24"}>
        <div className="px-4 sm:px-12">
          <SectionHeading kicker={t.gallery.kicker} title={t.gallery.title} accent={t.gallery.accent} />
        </div>

        {albums.length === 0 ? (
          <p className="mt-10 text-center text-cream/80">{t.gallery.empty}</p>
        ) : (
          <>
            <ul
              ref={trackRef}
              data-reveal="stagger-zoom"
              className={`mt-10 flex w-max gap-6 px-4 sm:px-12 lg:px-[max(3rem,calc((100vw-72rem)/2))] ${
                pinned ? "will-change-transform" : "max-w-full snap-x snap-mandatory scroll-px-4 overflow-x-auto pb-4 sm:scroll-px-12"
              }`}
            >
              {albums.map((album, i) => {
                const title = localized(album, "title", lang);
                return (
                  <li key={album.slug} className="w-[82vw] shrink-0 snap-start sm:w-[58vw] lg:w-[min(44vw,40rem)]">
                    <Link
                      href={`/gallery/${album.slug}/`}
                      // Static export names dynamic-route prefetch files differently than the router requests them,
                      // so prefetching only produces 404s; the album still loads instantly on click.
                      prefetch={false}
                      data-tilt
                      className="group relative flex h-[min(50svh,34rem)] min-h-80 flex-col justify-end overflow-hidden rounded-lg border border-white/10 focus-visible:outline-2 focus-visible:outline-crimson"
                    >
                      <img
                        src={album.cover && asset(album.cover)}
                        alt={title}
                        loading="lazy"
                        className="absolute inset-0 size-full object-cover transition duration-700 ease-out group-hover:scale-105 group-hover:saturate-125"
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                      <span className="absolute inset-0 rounded-lg opacity-0 shadow-[inset_0_0_0_1px_rgb(229_53_56/0.6),inset_0_0_50px_rgb(229_53_56/0.25)] transition-opacity group-hover:opacity-100" />

                      {/* Big index number, editorial style. */}
                      <span aria-hidden="true" className="absolute top-4 left-6 font-display text-7xl font-bold text-cream/90 italic">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="absolute top-5 right-5 rounded-full bg-black/55 px-3 py-1.5 font-label text-[11px] tracking-[0.2em] text-cream uppercase backdrop-blur">
                        {album.photos.length} {t.gallery.photos}
                      </span>

                      <span className="relative p-6">
                        <span className="font-label text-[11px] font-bold tracking-[0.25em] text-crimson uppercase">
                          {formatAlbumDate(album.date, lang)}
                        </span>
                        <span className="mt-2 block font-display text-3xl font-bold text-cream sm:text-4xl">{title}</span>
                        <span className="mt-2 line-clamp-2 block max-w-lg text-cream/85">{localized(album, "description", lang)}</span>
                        <span className="mt-4 inline-flex items-center gap-2 font-label text-[11px] font-bold tracking-[0.2em] text-cream/85 uppercase transition group-hover:text-crimson">
                          {t.gallery.view} <span className="transition-transform group-hover:translate-x-1">→</span>
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
              {instagram && (
                <li className="w-[70vw] shrink-0 snap-start sm:w-[40vw] lg:w-[24rem]">
                  <a
                    href={instagram.url}
                    target="_blank"
                    rel="noreferrer"
                    data-tilt
                    className="glass group flex h-[min(50svh,34rem)] min-h-80 flex-col items-center justify-center gap-4 rounded-lg p-8 text-center"
                  >
                    <span className="grid size-16 place-items-center rounded-full border border-crimson/50 text-2xl text-crimson transition group-hover:bg-crimson group-hover:text-white">
                      →
                    </span>
                    <span className="font-display text-3xl font-bold text-cream">{t.gallery.more}</span>
                    <span className="text-cream/85">{t.gallery.moreText}</span>
                  </a>
                </li>
              )}
            </ul>
            {pinned && (
              <div aria-hidden="true" className="mx-auto mt-8 h-px w-48 bg-white/10">
                <span ref={barRef} className="block h-full origin-left scale-x-0 bg-crimson shadow-[0_0_8px_var(--color-crimson)]" />
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
