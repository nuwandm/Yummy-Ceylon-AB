"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/lib/asset";

// Floating dish photo that trails the mouse over any `[data-dish-image]` element, tilting with the
// direction of travel. Plain DOM in a rAF loop, so moving the mouse never re-renders React.
export function DishPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const box = ref.current;
    const img = imgRef.current;
    if (!box || !img || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    let active: Element | null = null;
    let rafId = 0;

    const loop = () => {
      const dx = target.x - pos.x;
      pos.x += dx * 0.16;
      pos.y += (target.y - pos.y) * 0.16;
      const tilt = Math.max(-14, Math.min(14, dx * 0.12));
      box.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) rotate(${tilt}deg)`;
      rafId = Math.abs(dx) > 0.1 || active ? requestAnimationFrame(loop) : 0;
    };
    const onMove = (e: PointerEvent) => {
      target.x = e.clientX + 24;
      target.y = e.clientY - 110;
      const hit = (e.target as Element).closest?.("[data-dish-image]") ?? null;
      if (hit !== active) {
        if (hit) {
          img.src = asset(hit.getAttribute("data-dish-image")!);
          if (!active) (pos.x = target.x), (pos.y = target.y);
        }
        active = hit;
        if (hit) box.dataset.on = "";
        else delete box.dataset.on;
      }
      if (!rafId) rafId = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="dish-preview pointer-events-none fixed top-0 left-0 z-50 w-56">
      <div className="dish-preview-card aspect-4/5 overflow-hidden rounded-lg border border-crimson/40 bg-ink shadow-[0_30px_60px_-20px_rgb(0_0_0/0.9),0_0_40px_-10px_rgb(229_56_59/0.5)]">
        <img ref={imgRef} alt="" className="size-full object-cover" />
      </div>
    </div>
  );
}
