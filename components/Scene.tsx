"use client";

import { asset } from "@/lib/asset";
import { wordCount, Words } from "./Words";

type SceneProps = {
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
  /** Card shown under the photo, e.g. opening hours. The chapter then packs into one screen on desktop. */
  below?: React.ReactNode;
};

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

// One editorial home-page chapter: framed photo beside a large title. On scroll the photo slides in
// and wipes open (then drifts with the page), while the kicker, words and copy follow in turn.
export function Scene({ kicker, title, accent, text, image, reverse, arch, children, below }: SceneProps) {
  const shape = arch ? "rounded-t-full" : "rounded-sm";
  // Arches are portrait; with a card underneath the photo becomes a short banner so the chapter fits one screen.
  const aspect = arch ? "aspect-[4/5]" : below ? "aspect-[21/9]" : "aspect-[4/3]";

  return (
    <section className={`px-4 py-20 sm:px-12 ${below ? "lg:flex lg:min-h-[calc(100svh-4rem)] lg:items-center lg:py-10" : "lg:py-28"}`}>
      <div className={`mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-2 ${below ? "lg:gap-16" : "lg:gap-20"}`}>
        <div data-reveal={reverse ? "right" : "left"} className={`mx-auto w-full max-w-lg ${reverse ? "lg:order-2" : ""}`}>
          <figure className="relative">
            {/* Offset hairline frame behind the photo. */}
            <span
              aria-hidden="true"
              data-reveal="draw"
              style={delay(500)}
              className={`absolute inset-0 translate-y-4 border border-crimson/40 ${shape} ${reverse ? "-translate-x-4" : "translate-x-4"}`}
            />
            <div data-tilt data-reveal="clip" style={delay(150)} className={`group relative overflow-hidden border border-white/10 ${shape} ${aspect}`}>
              <img
                src={asset(image)}
                alt=""
                loading="lazy"
                className="parallax size-full object-cover transition duration-1000 ease-out group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
            </div>
          </figure>
          {below && (
            <div data-reveal="up" style={delay(300)} className="mt-8">
              {below}
            </div>
          )}
        </div>

        <div className="text-center lg:text-left">
          <p
            data-reveal="blur"
            className="ornament font-label text-[11px] font-bold tracking-[0.35em] text-crimson uppercase lg:justify-start lg:before:hidden"
          >
            {kicker}
          </p>
          <h2
            data-reveal="words"
            style={delay(150)}
            className="mt-6 font-display text-5xl leading-[1.02] font-bold tracking-tight text-balance text-cream sm:text-7xl xl:text-[5.25rem]"
          >
            <Words text={title} />{" "}
            <span className="font-script text-[1.3em] font-bold">
              <Words text={accent} start={wordCount(title)} className="text-glow" />
            </span>
          </h2>
          <p data-reveal="up" style={delay(500)} className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-cream/85 lg:mx-0">
            {text}
          </p>
          <div data-reveal="up" style={delay(650)} className="text-left">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
