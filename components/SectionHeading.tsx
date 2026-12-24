import { wordCount, Words } from "./Words";

type SectionHeadingProps = {
  kicker: string;
  title: string;
  accent?: string;
  intro?: string;
  as?: "h1" | "h2";
};

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

// Centred, classic section heading: kicker between hairlines, serif title, small diamond rule.
// On scroll the words rise into place over a giant outlined copy of the kicker sliding behind.
export function SectionHeading({ kicker, title, accent, intro, as: Heading = "h2" }: SectionHeadingProps) {
  return (
    <div className="relative text-center">
      <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 -z-10 w-screen -translate-x-1/2 -translate-y-1/2">
        <span className="ghost-text block font-display text-[clamp(5rem,16vw,15rem)] leading-none font-bold whitespace-nowrap italic">
          {kicker} · {kicker}
        </span>
      </div>
      <p data-reveal="blur" className="ornament font-label text-[11px] font-bold tracking-[0.35em] text-crimson uppercase">
        {kicker}
      </p>
      <Heading
        data-reveal="words"
        style={delay(120)}
        className="mt-5 font-display text-4xl leading-[1.05] font-bold tracking-tight text-cream sm:text-6xl"
      >
        <Words text={title} />
        {accent && (
          <>
            {" "}
            <span className="font-script text-[1.3em] font-bold">
              <Words text={accent} start={wordCount(title)} className="text-glow" />
            </span>
          </>
        )}
      </Heading>
      <span aria-hidden="true" data-reveal="draw" style={delay(450)} className="divider mx-auto mt-6" />
      {intro && (
        <p data-reveal="up" style={delay(500)} className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-cream/85">
          {intro}
        </p>
      )}
    </div>
  );
}
