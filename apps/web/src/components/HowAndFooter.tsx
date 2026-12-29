const steps = [
  { title: "Pick your plate", text: "Search a dish, browse a category or open a kitchen’s menu." },
  { title: "Fill your bag", text: "Set quantities, apply an offer and check the total before you pay." },
  { title: "Eat well", text: "Your food is cooked to order and brought to your door." },
];

export function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title" className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
      <h2 id="how-title" className="text-3xl font-bold sm:text-4xl">Hungry to happy in three steps</h2>
      <ol className="mt-10 grid gap-10 md:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.title} className="border-t-2 border-ink pt-5">
            <span className="font-display text-5xl font-extrabold text-primary" aria-hidden>0{i + 1}</span>
            <h3 className="mt-3 text-xl font-semibold">{s.title}</h3>
            <p className="mt-2 text-muted">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-2xl font-extrabold">Fresh<span className="text-primary">Bite</span></p>
          <p className="mt-1 text-sm text-muted">Good food. Great mood. Every bite matters.</p>
        </div>
        <p className="text-sm text-muted">A portfolio project. Restaurants, ratings and offers are sample data. Food photos from Unsplash; hero image supplied by the project owner.</p>
      </div>
    </footer>
  );
}
