// Splits a label into letters so `.nav-link:hover` can hop them one after another.
// Screen readers get the whole word; the per-letter copy is hidden from them.
export function HopText({ children }: { children: string }) {
  return (
    <>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {[...children].map((char, i) => (
          <span key={i} className="hop-char" style={{ "--i": i } as React.CSSProperties}>
            {char}
          </span>
        ))}
      </span>
    </>
  );
}
