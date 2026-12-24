"use client";

import { useLanguage } from "./LanguageProvider";
import { menu } from "./menu";

// Slow band of dish names between sections; pauses while hovered.
export function Marquee() {
  const { lang } = useLanguage();
  const names = menu.flatMap((c) => c.dishes.map((d) => d.name[lang])).slice(0, 10);

  return (
    <div data-reveal="blur" aria-hidden="true" className="marquee overflow-hidden border-y border-crimson/15 bg-black/30 py-6 sm:py-8">
      <div className="marquee-track flex w-max items-center">
        {/* Two copies, so the -50% loop is seamless. */}
        {[...names, ...names].map((name, i) => (
          <span key={i} className="flex items-center">
            <span
              className={`px-8 font-display text-3xl font-bold whitespace-nowrap italic transition-colors duration-500 sm:text-5xl ${
                i % 2 ? "text-crimson" : "text-cream"
              }`}
            >
              {name}
            </span>
            <span className="text-xl text-crimson">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
