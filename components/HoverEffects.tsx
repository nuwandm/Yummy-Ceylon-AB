"use client";

import { useEffect, useRef } from "react";

// Cards that tilt toward the mouse with a spotlight; pills that are pulled toward it.
const TILT = ".glass:not(.no-lift):not(.rounded-full), .tile, [data-tilt]";
const MAGNET = "a.rounded-full, button.rounded-full, .btn, [data-magnetic]";

/**
 * Mouse-only hover layer for the whole site: a soft red glow behind content that follows the
 * mouse, 3D tilt + spotlight on cards and magnetic buttons. The native cursor is left alone.
 * Everything is written straight to the DOM in a rAF, so moving the mouse never renders React.
 */
export function HoverEffects() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const motion = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let x = 0;
    let y = 0;
    let rafId = 0;
    let tilted: HTMLElement | null = null;
    let magnet: HTMLElement | null = null;
    // Measured once on enter: re-measuring while the element moves under the mouse would feed back.
    let magnetRect: DOMRect | null = null;

    const release = (el: HTMLElement | null, props: string[]) => props.forEach((p) => el?.style.removeProperty(p));

    const frame = () => {
      rafId = 0;
      glow.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`;

      if (tilted) {
        const r = tilted.getBoundingClientRect();
        const px = Math.min(Math.max((x - r.left) / r.width, 0), 1);
        const py = Math.min(Math.max((y - r.top) / r.height, 0), 1);
        tilted.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        tilted.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
        if (motion) {
          // Big cards tilt less than small ones.
          const max = Math.min(9, 2400 / r.width);
          tilted.style.setProperty("--rx", `${((0.5 - py) * max).toFixed(2)}deg`);
          tilted.style.setProperty("--ry", `${((px - 0.5) * max).toFixed(2)}deg`);
        }
      }
      if (magnet && magnetRect && motion) {
        const dx = x - (magnetRect.left + magnetRect.width / 2);
        const dy = y - (magnetRect.top + magnetRect.height / 2);
        magnet.style.setProperty("--tx", `${(dx * 0.3).toFixed(1)}px`);
        magnet.style.setProperty("--ty", `${(dy * 0.4).toFixed(1)}px`);
      }
    };
    const requestFrame = () => {
      if (!rafId) rafId = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      glow.style.opacity = "1";
      requestFrame();
    };

    // Targets change only when the pointer crosses into a new element.
    const onOver = (e: PointerEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      if (!target) return;
      const nextTilt = target.closest<HTMLElement>(TILT);
      if (nextTilt !== tilted) {
        release(tilted, ["--rx", "--ry"]);
        tilted = nextTilt;
        tilted?.classList.add("fx-tilt");
      }
      const nextMagnet = target.closest<HTMLElement>(MAGNET);
      if (nextMagnet !== magnet) {
        release(magnet, ["--tx", "--ty"]);
        magnet = nextMagnet;
        magnetRect = magnet?.getBoundingClientRect() ?? null;
      }
      requestFrame();
    };

    const onOut = (e: PointerEvent) => {
      if (e.relatedTarget) return;
      // Left the window.
      glow.style.opacity = "0";
      release(tilted, ["--rx", "--ry"]);
      release(magnet, ["--tx", "--ty"]);
      tilted = magnet = null;
    };
    // The page moves under a still mouse: let go of the magnet rather than pull from a stale spot.
    const onScroll = () => {
      release(magnet, ["--tx", "--ty"]);
      magnet = null;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerout", onOut, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return <div ref={glowRef} aria-hidden="true" className="fx-glow" />;
}
