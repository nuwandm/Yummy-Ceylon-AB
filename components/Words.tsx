// Splits text into masked words that rise into place inside a `data-reveal="words"` element.
// `start` continues the stagger count when a heading is built from several pieces.
export function Words({ text, start = 0, className = "" }: { text: string; start?: number; className?: string }) {
  return text.split(" ").map((word, i) => (
    <span key={i}>
      {i > 0 && " "}
      <span className="word">
        <span className={className} style={{ "--w": start + i } as React.CSSProperties}>
          {word}
        </span>
      </span>
    </span>
  ));
}

export const wordCount = (text: string) => text.split(" ").length;
