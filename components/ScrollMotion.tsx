"use client";

import { useEffect } from "react";

/**
 * Plays the `[data-reveal]` entrance animations (see globals.css) once each element scrolls into view,
 * by setting `data-in` on it. Stagger containers also get `--i` on their children for the delay.
 * A MutationObserver picks up content that appears later (client navigation, language switch).
 */
export function ScrollMotion() {
  useEffect(() => {
    (window as Window & { __motion?: boolean }).__motion = true;
    const html = document.documentElement;
    if (!html.classList.contains("motion")) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.in = "";
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );

    // Tracked per effect run (not as a DOM attribute) so React's dev double-run re-observes everything.
    const watched = new WeakSet<Element>();
    const scan = () => {
      document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-in])").forEach((el) => {
        if (watched.has(el)) return;
        watched.add(el);
        if (el.dataset.reveal?.startsWith("stagger")) {
          [...el.children].forEach((child, i) => (child as HTMLElement).style.setProperty("--i", String(i)));
        }
        io.observe(el);
      });
    };
    // While the first-visit intro curtain is up, hold the entrances so they play as it lifts.
    let ready = false;
    const holdId = window.setTimeout(() => ((ready = true), scan()), html.classList.contains("intro") ? 1700 : 0);

    let rafId = 0;
    const mo = new MutationObserver(() => {
      if (ready && !rafId) rafId = requestAnimationFrame(() => ((rafId = 0), scan()));
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      clearTimeout(holdId);
      cancelAnimationFrame(rafId);
      mo.disconnect();
      io.disconnect();
    };
  }, []);

  return null;
}

/**
 * Runs before first paint: opt in to the hidden "before" states, with a fallback if scripts never start,
 * and show the intro curtain on the first page of a browser session.
 */
export const motionBootScript = `(function(){var d=document.documentElement;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('motion');try{if(!sessionStorage.getItem('yc-intro')){sessionStorage.setItem('yc-intro','1');d.classList.add('intro')}}catch(e){}setTimeout(function(){if(!window.__motion)d.classList.remove('motion')},4000)})()`;
