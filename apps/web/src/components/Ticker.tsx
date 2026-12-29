const words = ["Wood-fired pizza", "Stacked burgers", "Paneer tikka", "Slow biryani", "Fresh bowls", "Sweet endings"];

/** Decorative moving strip. The list is doubled so the loop has no gap. */
export function Ticker() {
  return (
    <div aria-hidden className="mb-20 -rotate-1 overflow-hidden bg-primary py-4 text-ink">
      <div className="ticker flex w-max">
        {[...words, ...words, ...words, ...words].map((w, i) => (
          <span key={i} className="flex items-center gap-6 pr-6 font-display text-xl font-bold uppercase tracking-wide">
            {w}<span className="text-2xl">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
