"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "./LanguageProvider";

// A number that counts up from zero the first time it scrolls into view. The final value is rendered
// up front, so it reads correctly without JavaScript, for screen readers and with reduced motion.
// `delay` (ms) lets the count wait for an entrance animation, so it plays while visible.
export function CountUp({
  value,
  decimals = 0,
  duration = 1600,
  delay = 0,
}: {
  value: number;
  decimals?: number;
  duration?: number;
  delay?: number;
}) {
  const { lang } = useLanguage();
  const ref = useRef<HTMLSpanElement>(null);
  const format = (n: number) =>
    n.toLocaleString(lang === "sv" ? "sv-SE" : "en-GB", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

  useEffect(() => {
    const el = ref.current;
    if (!el || !document.documentElement.classList.contains("motion")) return;
    let rafId = 0;
    let holdId = 0;
    // Don't count behind the first-visit intro curtain (it lifts ~1.7 s after load).
    const hold = () => (document.documentElement.classList.contains("intro") ? Math.max(1700 - performance.now(), 0) : 0);
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      el.textContent = format(0);
      holdId = window.setTimeout(() => (rafId = requestAnimationFrame(run)), hold() + delay);
    });
    const run = (start: number) => {
      const step = (now: number) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(2, -10 * p); // ease-out-expo
        el.textContent = format(p === 1 ? value : value * eased);
        if (p < 1) rafId = requestAnimationFrame(step);
      };
      step(start);
    };
    io.observe(el);
    return () => {
      clearTimeout(holdId);
      io.disconnect();
      cancelAnimationFrame(rafId);
      el.textContent = format(value);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, decimals, duration, delay, lang]);

  // Reserve the final width (right-aligned) so neighbours like "kr" don't shift while digits are added.
  const digits = format(value).replace(/\D/g, "").length;
  const minWidth = `${digits + (decimals ? 0.3 : 0)}ch`;
  // Set as innerHTML (a plain formatted number) so React doesn't track the text node the effect rewrites.
  return (
    <span
      ref={ref}
      className="inline-block text-right tabular-nums"
      style={{ minWidth }}
      dangerouslySetInnerHTML={{ __html: format(value) }}
    />
  );
}
