export function SpineRail() {
  return (
    <div
      aria-hidden
      className="fixed left-0 top-0 z-40 hidden h-screen w-[72px] flex-col items-center justify-between border-r border-ink/10 bg-ivory py-6 xl:flex"
    >
      <span className="h-2.5 w-2.5 bg-gold" />
      <span
        className="label-xs whitespace-nowrap text-ink/45"
        style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
      >
        The Westmere — A More Refined Stay
      </span>
      <span className="label-xs text-ink/45">Lagos</span>
    </div>
  );
}
