"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";

type SceneProps = {
  index: number;
  total: number;
  kicker: string;
  title: string;
  accent: string;
  text: string;
  image: string;
  /** Photo on the right instead of the left (desktop). */
  reverse?: boolean;
  /** Arched top instead of a plain frame. */
  arch?: boolean;
  children?: React.ReactNode;
  /** Card shown under the photo, e.g. opening hours. */
  below?: React.ReactNode;
};

const pad = (n: number) => String(n).padStart(2, "0");

// One editorial home-page chapter: framed photo beside numbered text, fading up when first seen.
export function Scene({ index, total, kicker, title, accent, text, image, reverse, arch, children, below }: SceneProps) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setActive(true);
        io.disconnect();
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const shape = arch ? "rounded-t-full" : "rounded-sm";
  // Arches are portrait; a card underneath needs the photo's own wide shape to keep the column short.
  const aspect = arch ? "aspect-[4/5]" : below ? "aspect-[16/9]" : "aspect-[4/3]";

  return (
    <section ref={ref} className="px-4 py-20 sm:px-12 lg:py-28">
      <div
        // Opacity + translate only: both run on the compositor.
        className={`mx-auto grid max-w-6xl items-center gap-14 transition-[opacity,translate] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] lg:grid-cols-2 lg:gap-20 ${
          active ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        }`}
      >
        <div className={`mx-auto w-full max-w-lg ${reverse ? "lg:order-2" : ""}`}>
          <figure className="relative">
            {/* Offset hairline frame behind the photo. */}
            <span
              aria-hidden="true"
              className={`absolute inset-0 translate-y-4 border border-crimson/40 ${shape} ${reverse ? "-translate-x-4" : "translate-x-4"}`}
            />
            <div data-tilt className={`group relative overflow-hidden border border-white/10 ${shape} ${aspect}`}>
              <img
                src={asset(image)}
                alt=""
                loading="lazy"
                className="size-full object-cover transition duration-1000 ease-out group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
            </div>
          </figure>
          {below && <div className="mt-10">{below}</div>}
        </div>

        <div className="text-center lg:text-left">
          <span aria-hidden="true" className="text-outline font-display text-7xl leading-none font-bold sm:text-8xl">
            {pad(index + 1)}
            <span className="text-3xl sm:text-4xl">/{pad(total)}</span>
          </span>
          <p className="ornament mt-6 font-label text-[11px] font-bold tracking-[0.35em] text-crimson uppercase lg:justify-start lg:before:hidden">
            {kicker}
          </p>
          <h2 className="mt-5 font-display text-4xl leading-[1.05] font-bold tracking-tight text-cream sm:text-6xl">
            {title} <span className="text-glow font-script text-[1.3em] font-bold">{accent}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-cream/70 lg:mx-0">{text}</p>
          <div className="text-left">{children}</div>
        </div>
      </div>
    </section>
  );
}
