/**
 * The page's single h1. Words rise + fade on load using a pure-CSS animation, so it
 * starts on first paint (no flash before JS hydrates) and the global reduced-motion
 * rule in globals.css makes it finish instantly. Reads as a normal sentence for screen readers.
 */
export function HeroTitle({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <h1 className="text-5xl font-semibold text-ink sm:text-6xl lg:text-7xl xl:text-8xl">
      {words.map((w, i) => (
        <span key={i}>
          <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
            <span className="hw inline-block" style={{ animationDelay: `${0.05 + i * 0.08}s` }}>
              {w}
            </span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </h1>
  );
}
