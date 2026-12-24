"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageProvider";
import { site, telHref } from "./site";
import { Words } from "./Words";

const heading = "font-label text-[11px] font-bold tracking-[0.3em] text-crimson uppercase";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="mt-16 border-t border-crimson/15 bg-black/50 px-4 pt-20 pb-10 sm:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <Link href="/" data-reveal="words" className="inline-block font-display text-5xl font-bold text-cream sm:text-7xl">
            <Words text="Yummy" />{" "}
            <Words text="Ceylon" start={1} className="text-crimson" />
          </Link>
          <p data-reveal="blur" style={{ "--d": "400ms" } as React.CSSProperties} className="mt-3 font-script text-3xl text-blush">{t.footer.tagline}</p>
          <span aria-hidden="true" data-reveal="draw" style={{ "--d": "600ms" } as React.CSSProperties} className="divider mx-auto mt-8" />
        </div>

        <div data-reveal="stagger" className="mt-14 grid gap-10 text-center sm:grid-cols-2 sm:text-left lg:grid-cols-4">
          <div>
            <p className={heading}>{t.footer.visit}</p>
            <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="link-underline mt-4 inline-block leading-relaxed text-cream/80 hover:text-crimson">
              {site.address}
            </a>
          </div>
          <div>
            <p className={heading}>{t.footer.hours}</p>
            <p className="mt-4 text-cream/80">
              {t.visit.days} · {site.hours}
            </p>
            <p className="mt-1 text-sm text-cream/80">
              {t.map.lunch} · {site.lunchHours}
            </p>
          </div>
          <div>
            <p className={heading}>{t.footer.contact}</p>
            <a href={`mailto:${site.email}`} className="link-underline mt-4 inline-block text-cream/80 hover:text-crimson">
              {site.email}
            </a>
            {site.phone && (
              <a href={telHref(site.phone)} className="link-underline mt-1 block w-fit text-cream/80 hover:text-crimson max-sm:mx-auto">
                {site.phone}
              </a>
            )}
          </div>
          <div>
            <p className={heading}>{t.footer.follow}</p>
            <div className="mt-4 flex flex-col items-center gap-1 sm:items-start">
              {site.socials.map((s) => (
                <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="link-underline text-cream/80 hover:text-crimson">
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center gap-4 border-t border-white/10 pt-6 font-label text-[11px] font-bold tracking-[0.2em] text-cream/85 uppercase sm:flex-row sm:justify-between">
          <span>
            © {new Date().getFullYear()} Yummy Ceylon AB · {t.footer.rights}
          </span>
          <a href="#top" className="nav-link hover:text-crimson" onClick={(e) => (e.preventDefault(), window.scrollTo({ top: 0, behavior: "smooth" }))}>
            {t.footer.top} ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
