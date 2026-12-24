// First-visit curtain: "Yummy Ceylon" assembles letter by letter, then the panel lifts away with a red
// edge. Pure CSS, shown only when the boot script adds `intro` to <html> (once per browser session).
export function Intro() {
  let i = 0;
  const letters = (word: string, className: string) =>
    [...word].map((ch) => (
      <span key={i} className={`intro-char ${className}`} style={{ "--i": i++ } as React.CSSProperties}>
        {ch}
      </span>
    ));

  return (
    <div id="intro" aria-hidden="true">
      <div className="text-center">
        <p className="font-display text-5xl font-bold tracking-tight sm:text-7xl">
          {letters("Yummy", "text-cream")} {letters("Ceylon", "text-crimson")}
        </p>
        <span className="intro-line mx-auto mt-6 block h-px w-40 bg-crimson shadow-[0_0_10px_var(--color-crimson)]" />
        <p className="intro-sub mt-5 font-label text-[11px] font-bold tracking-[0.4em] text-cream/85 uppercase">Restaurant · Göteborg</p>
      </div>
    </div>
  );
}
