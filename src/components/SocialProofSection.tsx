import { ArrowDown, Star } from "lucide-react";
import logoAmpol from "@/assets/logos/ampol.svg";
import logoBrand02 from "@/assets/logos/brand02.svg";
import logoBrand04 from "@/assets/logos/brand04.svg";
import logoCamzilla from "@/assets/logos/camzilla.svg";
import logoIga from "@/assets/logos/iga.svg";
import logoWestcoast from "@/assets/logos/westcoast.svg";

const clientLogos = [
  { src: logoBrand02, alt: "Coles" },
  { src: logoBrand04, alt: "FreeChoice" },
  { src: logoIga, alt: "IGA Liquor" },
  { src: logoWestcoast, alt: "West Coast Motorcycles" },
  { src: logoAmpol, alt: "Ampol" },
  { src: logoCamzilla, alt: "Camzilla" },
];

const circumference = 2 * Math.PI * 41;

const SocialProofSection = () => {
  return (
    <section className="py-16 lg:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="section-heading">When seconds matter, businesses choose certainty</h2>
          <p className="section-subtext mt-4">
            Across Australia and New Zealand, retailers, warehouses, and high-risk facilities rely on Fog Bandit to
            stop theft in real time – not just record it after the damage is done.
          </p>
          <a href="#case-studies" className="btn-primary mt-6 inline-flex">
            See Customer Results <ArrowDown className="w-4 h-4" />
          </a>
        </div>

        {/* Logo marquee - continuous scrolling, colorful */}
        <div className="mt-14 overflow-hidden relative">
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-background to-transparent z-10" />
          <div className="flex animate-marquee gap-14 items-center">
            {[...clientLogos, ...clientLogos, ...clientLogos].map((logo, i) => (
              <img key={`${logo.alt}-${i}`} src={logo.src} alt={logo.alt} className="h-10 w-auto shrink-0" />
            ))}
          </div>
        </div>

        {/* Ratings card */}
        <div className="mt-14 border border-border rounded-2xl p-8 lg:p-10">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            {/* Stars & rating */}
            <div className="lg:border-r lg:border-border lg:pr-12">
              <div className="flex items-center gap-1">
                {[1,2,3,4].map(i => <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />)}
                <Star className="w-5 h-5 fill-amber-400/30 text-amber-400/30" />
              </div>
              <p className="font-heading font-bold text-base mt-2 text-secondary">4.8 out of 5 stars</p>
              <a href="#" className="text-primary text-sm font-semibold hover:underline">Rated by those who depend on it →</a>
              <p className="text-muted-foreground text-sm mt-3">
                Security solutions starting from <strong className="text-secondary">AUD 1,550</strong><br />
                (installation not included).
              </p>
            </div>

            {/* Score circles - single red ring */}
            <div className="flex items-center gap-10 lg:gap-16">
              {[
                { score: "9.6", label: "Ease of deployment", percent: 96 },
                { score: "9.6", label: "Support & reliability", percent: 96 },
                { score: "9.6", label: "Return on protection", percent: 96 },
              ].map((item) => {
                const offset = circumference - (item.percent / 100) * circumference;
                return (
                  <div key={item.label} className="text-center">
                    <div className="w-[100px] h-[100px] mx-auto relative">
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="44" fill="none" stroke="hsl(var(--border))" strokeWidth="2.5" />
                        <circle cx="50" cy="50" r="44" fill="none" stroke="hsl(var(--primary))" strokeWidth="2.5" strokeDasharray={2 * Math.PI * 44} strokeDashoffset={2 * Math.PI * 44 * (1 - item.percent / 100)} strokeLinecap="round" />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center text-2xl font-heading font-bold text-secondary">{item.score}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-3">{item.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProofSection;
