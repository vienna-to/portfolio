export default function ScrollIndicator() {
  return (
    <div className="flex flex-col items-center gap-3" aria-hidden="true">
      <span className="text-[11px] tracking-[0.3em] uppercase text-ink/60">
        Scroll
      </span>
      <span className="relative flex h-10 w-6 items-start justify-center rounded-full border-2 border-ink/40 pt-2">
        <span className="block h-2 w-1.5 rounded-full bg-red animate-scroll-dot" />
      </span>
    </div>
  );
}
