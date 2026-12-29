// Decorative only: warm light, a large wordmark and embers rising behind the food.
const embers = Array.from({ length: 22 }, (_, i) => ({
  left: (i * 37 + 5) % 100,
  size: 3 + (i % 4) * 2,
  duration: 7 + (i % 5) * 2,
  delay: -((i * 1.7) % 12),
}));

export function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_30%_48%,rgb(244_123_53/0.38),rgb(150_60_15/0.18)_45%,transparent_75%),radial-gradient(ellipse_120%_40%_at_50%_108%,rgb(140_70_30/0.45),transparent_70%),radial-gradient(circle_at_92%_8%,rgb(244_123_53/0.16),transparent_35%)]" />
      <p className="absolute inset-x-0 top-[10%] select-none whitespace-nowrap text-center font-display text-[17vw] font-extrabold leading-none text-cream/[0.05]">
        FRESHBITE
      </p>
      {embers.map((e, i) => (
        <span
          key={i}
          className="ember absolute bottom-0 rounded-full bg-primary blur-[1px]"
          style={{ left: `${e.left}%`, width: e.size, height: e.size, animationDuration: `${e.duration}s`, animationDelay: `${e.delay}s` }}
        />
      ))}
    </div>
  );
}
