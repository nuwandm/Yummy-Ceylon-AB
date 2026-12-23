type SectionHeadingProps = {
  kicker: React.ReactNode;
  title: string;
  accent?: string;
  intro?: string;
  as?: "h1" | "h2";
};

// Centred, classic section heading: kicker between hairlines, serif title, small diamond rule.
export function SectionHeading({ kicker, title, accent, intro, as: Heading = "h2" }: SectionHeadingProps) {
  return (
    <div className="text-center">
      <p className="ornament font-label text-[11px] font-bold tracking-[0.35em] text-crimson uppercase">{kicker}</p>
      <Heading className="mt-5 font-display text-4xl leading-[1.05] font-bold tracking-tight text-cream sm:text-6xl">
        {title}
        {accent && (
          <>
            {" "}
            <span className="text-glow font-script text-[1.3em] font-bold">{accent}</span>
          </>
        )}
      </Heading>
      <span aria-hidden="true" className="divider mx-auto mt-6" />
      {intro && <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-cream/70">{intro}</p>}
    </div>
  );
}
