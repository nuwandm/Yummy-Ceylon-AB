"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "./LanguageProvider";
import { site } from "./site";

const BUBBLE_KEY = "yc-wa-bubble";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

// Floating WhatsApp chat button: slides in once the visitor scrolls, pulses softly, opens a label on
// hover, and once per visit pops a small chat bubble that "types" a greeting before showing it.
export function WhatsAppButton() {
  const { t, lang } = useLanguage();
  const [shown, setShown] = useState(false);
  const [bubble, setBubble] = useState<"off" | "typing" | "on">("off");

  useEffect(() => {
    if (!site.whatsapp) return;
    const onScroll = () => setShown(window.scrollY > 240);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    let seen = false;
    try {
      seen = sessionStorage.getItem(BUBBLE_KEY) === "1";
    } catch {}
    const timers: number[] = [];
    if (!seen) {
      timers.push(window.setTimeout(() => (setShown(true), setBubble("typing")), 7000));
      timers.push(window.setTimeout(() => setBubble((b) => (b === "typing" ? "on" : b)), 8600));
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      timers.forEach(clearTimeout);
    };
  }, []);

  if (!site.whatsapp) return null;

  const closeBubble = () => {
    setBubble("off");
    try {
      sessionStorage.setItem(BUBBLE_KEY, "1");
    } catch {}
  };
  const href = `https://wa.me/${site.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(t.whatsapp.message)}`;

  return (
    <div
      data-shown={shown || bubble !== "off" ? "" : undefined}
      className="wa fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-30 flex flex-col items-end gap-4 sm:right-6 sm:bottom-6"
    >
      {bubble !== "off" && (
        <div key={lang} role="status" className="wa-bubble glass no-lift relative w-72 rounded-2xl rounded-br-sm p-4 pr-9 shadow-2xl">
          <button
            type="button"
            onClick={closeBubble}
            aria-label={t.whatsapp.close}
            className="absolute top-2.5 right-2.5 grid size-6 place-items-center rounded-full text-cream/80 transition hover:bg-white/10 hover:text-cream"
          >
            ✕
          </button>
          <div className="flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-crimson text-white shadow-[0_0_16px_rgb(229_56_59/0.5)]">
              <WhatsAppIcon className="size-5" />
            </span>
            <p className="font-display text-base font-bold text-cream">{site.name}</p>
          </div>
          {bubble === "typing" ? (
            <p aria-hidden="true" className="wa-typing mt-3 flex w-fit gap-1 rounded-full bg-white/10 px-3.5 py-2.5">
              <span />
              <span />
              <span />
            </p>
          ) : (
            <div className="wa-message">
              <p className="mt-3 text-sm leading-relaxed text-cream/90">
                <span className="font-semibold text-cream">{t.whatsapp.greeting}</span> {t.whatsapp.text}
              </p>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                onClick={closeBubble}
                className="mt-3 inline-flex items-center gap-2 font-label text-xs font-bold tracking-[0.15em] text-blush uppercase transition hover:text-cream"
              >
                {t.whatsapp.start} →
              </a>
            </div>
          )}
        </div>
      )}

      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        onClick={closeBubble}
        aria-label={t.whatsapp.label}
        className="wa-btn relative flex h-16 items-center rounded-full border border-white/15 px-[1.125rem]"
      >
        <span aria-hidden="true" className="wa-ring" />
        <span aria-hidden="true" className="wa-ring" />
        <span aria-hidden="true" className="wa-label font-label text-sm font-bold tracking-[0.08em] whitespace-nowrap">
          {t.whatsapp.label}
        </span>
        <WhatsAppIcon className="wa-icon relative size-7" />
      </a>
    </div>
  );
}
