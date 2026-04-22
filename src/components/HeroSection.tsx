import { ArrowRight } from "lucide-react";
import heroBg from "@/assets/hero-bg.png";
import heroBgMobile from "@/assets/hero-bg-mobile.png";
import acclaimBadge from "@/assets/acclaim-badge.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-[640px] lg:min-h-[620px] overflow-hidden">
      {/* Full background - desktop */}
      <div
        className="absolute inset-0 hidden md:block"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      {/* Full background - mobile */}
      <div
        className="absolute inset-0 md:hidden"
        style={{
          backgroundImage: `url(${heroBgMobile})`,
          backgroundSize: "cover",
          backgroundPosition: "center top",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/80 to-secondary/20" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-16 lg:pt-40 lg:pb-24">
        <div className="max-w-lg">
          <h1 className="text-3xl md:text-4xl lg:text-[44px] font-bold text-primary-foreground leading-[1.15] tracking-tight font-heading">
            End the break-in before it begins
          </h1>
          <p className="mt-5 text-primary-foreground/65 text-[15px] leading-relaxed max-w-[420px]">
            Fog Bandit doesn't just detect intruders — it shuts them down instantly.
            Within seconds, <strong className="text-primary-foreground font-medium">dense security fog</strong> fills the space, removes visibility,
            and forces criminals to abandon the attempt.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#quote" className="btn-primary">
              Get a quote <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#case-studies" className="inline-flex items-center gap-2 border border-primary-foreground/30 text-primary-foreground px-7 py-3.5 rounded-xl font-semibold text-sm transition-all hover:bg-primary-foreground/10">
              Explore Case Studies <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <img src={acclaimBadge} alt="AP 5 AND 10 Acclaim Badge" className="h-8 w-auto" />
            <p className="text-primary-foreground/50 text-[12px] leading-snug">
              <span className="text-primary-foreground/60 font-medium">Note:</span> Fog Bandit has received the highest security grade certificate named AP 5 AND 10 in France.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
