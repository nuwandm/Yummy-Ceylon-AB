"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "./LanguageProvider";
import { site } from "./site";

// Current weekday (1 = Mon … 7 = Sun) and "HH:MM" in the restaurant's time zone.
function nowInRestaurant() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: site.timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const day = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(get("weekday")) + 1;
  return { day, time: `${get("hour")}:${get("minute")}` };
}

export function OpeningHours({ compact }: { compact?: boolean }) {
  const { t } = useLanguage();
  // Computed after mount so server and client HTML match.
  const [now, setNow] = useState<{ day: number; time: string } | null>(null);

  useEffect(() => {
    const tick = () => setNow(nowInRestaurant());
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);

  const today = now && site.openingHours.find((h) => h.day === now.day);
  const isOpen = !!today && now!.time >= today.open && now!.time < today.close;

  return (
    <div className={`glass relative overflow-hidden rounded-lg ${compact ? "p-5 sm:p-6" : "p-6 sm:p-7"}`}>
      <span className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-crimson to-transparent" />
      <div className="flex items-center justify-between gap-3">
        <p className="font-label text-xs font-bold tracking-[0.3em] text-crimson uppercase">{t.hours.title}</p>
        {today && (
          <span
            className={`flex items-center gap-2 rounded-full border px-3 py-1 font-label text-[11px] font-bold tracking-[0.15em] uppercase ${
              isOpen ? "border-blush/50 bg-blush/10 text-blush" : "border-white/20 text-cream/85"
            }`}
          >
            <span className={`size-2 rounded-full ${isOpen ? "bg-blush shadow-[0_0_8px_var(--color-blush)]" : "bg-cream/50"}`} />
            {isOpen ? t.hours.openNow : t.hours.closedNow}
          </span>
        )}
      </div>

      <ul className={compact ? "mt-3" : "mt-5"}>
        {site.openingHours.map((h) => {
          const isToday = now?.day === h.day;
          return (
            <li
              key={h.day}
              className={`flex items-center justify-between rounded-sm px-3 text-base transition-colors ${compact ? "py-1.5" : "py-2.5"} ${
                isToday ? "bg-crimson font-bold text-white shadow-[0_8px_24px_-10px_rgb(229_56_59/0.8)]" : "border-b border-white/[0.06] text-cream/85 last:border-b-0"
              }`}
            >
              <span>{t.hours.days[h.day - 1]}</span>
              <span className="font-label text-[15px] font-semibold tabular-nums">
                {h.open} – {h.close}
              </span>
            </li>
          );
        })}
      </ul>

      <p className={`border-t border-white/10 text-sm leading-relaxed text-cream/85 ${compact ? "mt-3 pt-3" : "mt-4 pt-4"}`}>
        <span className="text-crimson">*</span> {t.hours.lunchNote} <span className="font-semibold text-cream">{site.lunchHours}</span>
      </p>
    </div>
  );
}
