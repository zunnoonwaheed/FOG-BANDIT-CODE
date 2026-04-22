const stats = [
  { value: "99.9%", label: "Harmless To Human", percent: 99.9 },
  { value: "99.9%", label: "Harmless To Pets", percent: 99.9 },
  { value: "99.9%", label: "Harmless To Electronics", percent: 99.9 },
  { value: "100%", label: "Doesn't Catch Fire", percent: 100 },
  { value: "95%", label: "Left No Residue", percent: 95 },
];

const circumference = 2 * Math.PI * 44;

const SafetyStatsSection = () => {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="section-heading">When seconds matter, businesses choose certainty</h2>
          <p className="section-subtext mt-4">
            Across Australia and New Zealand, retailers, warehouses, and high-risk facilities rely on Fog Bandit to
            stop theft in real time — not just record it after the damage is done.
          </p>
        </div>

        <div className="mt-12 border border-border rounded-2xl p-10">
          <div className="flex flex-wrap justify-center gap-10 lg:gap-14">
            {stats.map((stat) => {
              const offset = circumference - (stat.percent / 100) * circumference;
              return (
                <div key={stat.label} className="text-center">
                  <div className="w-[90px] h-[90px] mx-auto relative">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="44" fill="none" stroke="hsl(var(--border))" strokeWidth="2.5" />
                      <circle cx="50" cy="50" r="44" fill="none" stroke="hsl(var(--primary))" strokeWidth="2.5" strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round" />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-base font-heading font-bold text-secondary">{stat.value}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-3">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SafetyStatsSection;
