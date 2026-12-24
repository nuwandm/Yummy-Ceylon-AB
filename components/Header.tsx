"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { HopText } from "./HopText";
import { LanguageToggle } from "./LanguageToggle";
import { useLanguage } from "./LanguageProvider";
import { site, telHref } from "./site";

// Solid full-width bar that slims down once the page is scrolled.
export function Header() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const links = [
    { href: "/menu/", label: t.nav.menu },
    { href: "/#gallery", label: t.nav.gallery },
    { href: "/#reviews", label: t.nav.reviews },
    { href: "/#book", label: t.nav.book },
    { href: "/#find-us", label: t.nav.findUs },
  ];

  // Already on the home page, the logo link would do nothing: glide back to the top instead (and drop any #hash).
  const goHome = (e: React.MouseEvent) => {
    setOpen(false);
    if (pathname !== "/") return;
    e.preventDefault();
    const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
    if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
  };

  // Close the mobile menu with Esc.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b bg-ink pt-[env(safe-area-inset-top)] transition-[border-color,box-shadow] duration-500 ${
        scrolled || open ? "border-crimson/20 shadow-[0_12px_40px_-20px_rgb(0_0_0/0.9)]" : "border-white/5"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 transition-[height] duration-500 sm:px-8 ${
          scrolled ? "h-16" : "h-20 lg:h-24"
        }`}
      >
        <Link href="/" className="group flex min-w-0 items-center gap-3" onClick={goHome}>
          {/* Logo mark: lantern ring with a glowing core. */}
          <span className="relative grid size-9 shrink-0 place-items-center rounded-full border border-crimson/50 transition-transform duration-700 group-hover:rotate-180">
            <span className="size-2.5 rotate-45 bg-crimson shadow-[0_0_12px_3px_rgb(229_56_59/0.6)]" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold whitespace-nowrap text-cream sm:text-xl">
              Yummy <span className="text-crimson">Ceylon</span>
            </span>
            <span className="mt-1 hidden font-label text-[11px] font-bold tracking-[0.35em] text-cream/85 uppercase min-[400px]:block">
              Restaurant · Göteborg
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="nav-link font-label text-[12px] font-bold tracking-[0.22em] text-cream/85 uppercase">
              <HopText>{l.label}</HopText>
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          {site.phone && (
            <a
              href={telHref(site.phone)}
              className="nav-link hidden font-label text-[12px] font-bold tracking-[0.22em] text-cream/85 uppercase xl:inline"
            >
              ☎ {site.phone}
            </a>
          )}
          {/* On the narrowest phones the toggle moves into the menu so the name fits. */}
          <div className="hidden min-[360px]:block">
            <LanguageToggle />
          </div>
          <Link href="/#book" className="btn btn-primary hidden sm:inline-flex">
            {t.hero.book}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? t.nav.close : t.nav.open}
            className="grid size-10 place-items-center border border-white/15 text-cream transition hover:border-crimson active:scale-95 lg:hidden"
          >
            <span className="relative block h-3 w-4">
              <span className={`absolute left-0 h-px w-4 bg-current transition ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute top-1.5 left-0 h-px w-4 bg-current transition ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-px w-4 bg-current transition ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Main" className="border-t border-white/5 bg-ink px-4 pt-2 pb-6 lg:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between border-b border-white/5 py-4 font-display text-2xl font-bold text-cream transition hover:pl-2 hover:text-crimson"
            >
              {l.label}
              <span className="text-base text-crimson">→</span>
            </Link>
          ))}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <div className="min-[360px]:hidden">
              <LanguageToggle />
            </div>
            <Link href="/#book" onClick={() => setOpen(false)} className="btn btn-primary flex-1">
              {t.hero.book}
            </Link>
            {site.phone && (
              <a href={telHref(site.phone)} className="btn btn-outline flex-1">
                ☎ {t.nav.call}
              </a>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
