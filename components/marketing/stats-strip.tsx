const STATS = [
  { value: "250K+", label: "Active users" },
  { value: "₦12B+", label: "Processed monthly" },
  { value: "99.9%", label: "Uptime" },
  { value: "4.8/5", label: "App rating" },
];

export function StatsStrip() {
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
        {STATS.map((s) => (
          <div key={s.label} className="text-center">
            <p className="text-3xl font-bold text-brand-gradient sm:text-4xl">{s.value}</p>
            <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
