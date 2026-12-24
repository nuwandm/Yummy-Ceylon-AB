"use client";

import Link from "next/link";
import { Atmosphere } from "./Atmosphere";
import { Backdrop } from "./Backdrop";
import { CountUp } from "./CountUp";
import { DishPreview } from "./DishPreview";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { PageTransition } from "./PageTransition";
import { useLanguage } from "./LanguageProvider";
import { menu } from "./menu";
import { site } from "./site";
import { SectionHeading } from "./SectionHeading";

export function MenuView() {
  const { t, lang } = useLanguage();
  const { buffet } = site;

  return (
    <>
      <Backdrop />
      <Atmosphere />
      <Header />

      <PageTransition>
        <main className="px-4 pt-36 pb-20 sm:px-12">
          <div className="mx-auto max-w-6xl">
            <SectionHeading kicker={t.menuPage.kicker} title={t.menuPage.title} accent={t.menuPage.accent} intro={t.menuPage.intro} as="h1" />

            {/* Category jump links, pinned under the header while scrolling. */}
            <nav className="sticky top-20 z-30 mt-12 -mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
              <ul data-reveal="stagger" className="mx-auto flex w-max gap-2">
                {[{ id: "buffet", title: { en: t.menuPage.buffetTitle, sv: t.menuPage.buffetTitle } }, ...menu].map((c) => (
                  <li key={c.id}>
                    <a
                      href={`#${c.id}`}
                      className="glass block rounded-full px-4 py-2 font-label text-[11px] tracking-[0.2em] whitespace-nowrap text-cream/80 uppercase transition hover:text-crimson"
                    >
                      {c.title[lang]}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Buffet */}
            <section data-reveal="up" id="buffet" className="glass relative mt-10 overflow-hidden rounded-lg p-6 sm:p-8">
              <span className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-crimson to-transparent" />
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div>
                  <h2 className="font-display text-3xl font-bold text-cream">{t.menuPage.buffetTitle}</h2>
                  <p className="mt-2 font-label text-xs tracking-[0.2em] text-blush uppercase">
                    {t.menuPage.buffetDays} · {site.lunchHours}
                  </p>
                </div>
                <dl className="grid grid-cols-2 gap-3 md:w-[420px]">
                  {[
                    { label: t.lunch.adults, price: buffet.adult, drink: buffet.adultWithDrink },
                    { label: t.lunch.kids, price: buffet.kid, drink: buffet.kidWithDrink },
                  ].map((row) => (
                    <div key={row.label} className="tile rounded-md border border-white/10 bg-white/[0.03] p-4">
                      <dt className="font-label text-[11px] tracking-[0.25em] text-cream/80 uppercase">{row.label}</dt>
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
              </div>
            </section>

            {menu.map((category) => (
              <section key={category.id} id={category.id} className="mt-16">
                <h2 className="font-display text-3xl font-bold text-cream sm:text-4xl">{category.title[lang]}</h2>
                {category.intro && <p className="mt-2 max-w-2xl text-cream/80">{category.intro[lang]}</p>}
                <ul data-reveal="stagger" className="mt-6 grid gap-4 md:grid-cols-2">
                  {category.dishes.map((dish) => (
                    <li
                      key={dish.name.en}
                      data-dish-image={dish.image}
                      className="glass group relative overflow-hidden rounded-md p-5 transition hover:shadow-[inset_0_0_0_1px_rgb(229_53_56/0.45),0_0_40px_-14px_rgb(229_53_56/0.5)]"
                    >
                      <div className="flex items-baseline gap-3">
                        <h3 className="font-display text-lg font-bold text-cream">{dish.name[lang]}</h3>
                        {/* Dotted leader to the price, like a printed menu. */}
                        <span className="flex-1 border-b border-dotted border-white/15" />
                        {dish.price !== undefined && (
                          <span className="font-label text-sm text-crimson tabular-nums">{dish.price} kr</span>
                        )}
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-cream/80">{dish.description[lang]}</p>
                      {dish.spice && (
                        // Chillies light up one after another when the card is hovered.
                        <p className="spice mt-3 flex items-center gap-1" role="img" aria-label={`${t.menuPage.spice} ${dish.spice}/3`}>
                          {[1, 2, 3].map((n) => (
                            <span key={n} aria-hidden="true" className={n <= dish.spice! ? "spice-on" : "spice-off"} style={{ "--i": n } as React.CSSProperties}>
                              🌶
                            </span>
                          ))}
                        </p>
                      )}
                      {dish.vegetarian && (
                        <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-blush/35 px-2.5 py-1 font-label text-[11px] tracking-[0.15em] text-blush uppercase">
                          🌿 {t.menuPage.vegetarian}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            ))}

            <div data-reveal="up" className="glass mt-16 flex flex-col items-start justify-between gap-6 rounded-lg p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="space-y-2 text-sm text-cream/85">
                <p>⚠ {t.menuPage.allergens}</p>
                {menu.some((c) => c.dishes.some((d) => d.price === undefined)) && <p className="text-cream/80">{t.menuPage.priceNote}</p>}
              </div>
              <Link
                href="/#book"
                className="btn btn-primary shrink-0"
              >
                {t.menuPage.cta} →
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </PageTransition>
      {menu.some((c) => c.dishes.some((d) => d.image)) && <DishPreview />}
    </>
  );
}
