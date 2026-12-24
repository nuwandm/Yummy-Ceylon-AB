"use client";

import { useLanguage } from "./LanguageProvider";
import { site } from "./site";
import { SectionHeading } from "./SectionHeading";

const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&z=15&output=embed`;

export function MapSection() {
  const { t } = useLanguage();

  return (
    <section id="find-us" className="relative px-4 py-24 sm:px-12 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading kicker={t.map.kicker} title={t.map.title} accent={t.map.accent} />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_340px]">
          <div data-reveal="clip" className="glass no-lift relative overflow-hidden rounded-lg p-1.5">
            <span className="absolute inset-x-6 top-0 z-10 h-px bg-gradient-to-r from-transparent via-crimson to-transparent" />
            <iframe
              title={t.map.iframeTitle}
              src={embedUrl}
              className="h-[380px] w-full rounded-[0.35rem] border-0 sm:h-[460px]"
              // Dark, warm-tinted map to match the site.
              style={{ filter: "invert(0.92) hue-rotate(180deg) saturate(0.6) sepia(0.25) contrast(0.95)" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div data-reveal="right" className="glass flex flex-col gap-5 rounded-lg p-6">
            <div>
              <p className="font-label text-[11px] tracking-[0.25em] text-cream/80 uppercase">{t.visit.address}</p>
              <p className="mt-1 text-lg text-cream">{site.address}</p>
            </div>
            <div>
              <p className="font-label text-[11px] tracking-[0.25em] text-cream/80 uppercase">{t.visit.hours}</p>
              <p className="mt-1 text-cream">
                {t.visit.days} · {site.hours}
              </p>
              <p className="mt-1 text-sm text-blush">
                {t.map.lunch} · {site.lunchHours}
              </p>
            </div>
            <div>
              <p className="font-label text-[11px] tracking-[0.25em] text-cream/80 uppercase">{t.visit.email}</p>
              <a href={`mailto:${site.email}`} className="mt-1 block text-cream hover:text-crimson">
                {site.email}
              </a>
            </div>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary mt-auto"
            >
              {t.map.directions} →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
