// Fixed background for every page: warm black with slow-breathing red glows.
export function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink">
      <div
        className="absolute -top-[20%] -left-[15%] size-[70vmax] rounded-full [animation:glow-drift_18s_ease-in-out_infinite_alternate]"
        style={{ background: "radial-gradient(circle, rgb(176 16 42 / 0.35), transparent 60%)" }}
      />
      <div
        className="absolute -right-[20%] -bottom-[25%] size-[65vmax] rounded-full [animation:glow-drift_22s_ease-in-out_infinite_alternate-reverse]"
        style={{ background: "radial-gradient(circle, rgb(229 56 59 / 0.22), transparent 60%)" }}
      />
    </div>
  );
}
