/**
 * Large blurred teal blobs drifting slowly behind the hero.
 * Pure CSS (`.blob-a/b/c` in globals.css); frozen by the global reduced-motion rule.
 */
export function Blobs() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="blob blob-a absolute -left-24 -top-20 size-[22rem] rounded-full bg-brand-300/50 blur-3xl sm:size-[30rem]" />
      <div className="blob blob-b absolute -right-28 top-1/3 size-[20rem] rounded-full bg-brand-400/30 blur-3xl sm:size-[28rem]" />
      <div className="blob blob-c absolute -bottom-32 left-1/4 size-[18rem] rounded-full bg-brand-200/70 blur-3xl sm:size-[26rem]" />
    </div>
  );
}
