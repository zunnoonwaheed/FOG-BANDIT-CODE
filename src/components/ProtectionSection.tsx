import { useState } from "react";
import { Diamond, Box, Building2, Home, Landmark, Cannabis, Shield } from "lucide-react";
import fogJewelry from "@/assets/fog-jewelry.png";

const industries = [
  { id: "retail", label: "Retail & Jewellery", icon: Diamond, desc: "Eliminate smash-and-grab theft by removing visibility instantly — making it impossible for intruders to locate or access valuables." },
  { id: "warehouse", label: "Warehousing & Logistics", icon: Box, desc: "Protect high-value stock and distribution centres from targeted raids with instant fog deployment." },
  { id: "office", label: "SME & Office Spaces", icon: Building2, desc: "Safeguard equipment, data, and assets with a system that responds faster than any security guard." },
  { id: "residential", label: "Residential Protection", icon: Home, desc: "Give your home active defence capabilities that stop break-ins the moment they start." },
  { id: "financial", label: "Financial Institutions", icon: Landmark, desc: "Bank-grade protection with instant response, preventing access to vaults and secure areas." },
  { id: "cannabis", label: "Cannabis & Restricted Goods", icon: Cannabis, desc: "High-security protection for regulated goods with instant response fog systems." },
];

const ProtectionSection = () => {
  const [active, setActive] = useState("retail");

  return (
    <section id="solutions" className="py-16 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="section-heading">
            Protection Designed Around <span className="underline decoration-primary decoration-2 underline-offset-4">Your Risk</span>
          </h2>
          <p className="section-subtext mt-4">
            Every industry faces different threats. Fog Bandit adapts to each environment — delivering
            immediate response and eliminating opportunity for theft.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left - Accordion cards */}
          <div className="space-y-3">
            {industries.map((item) => (
              <button
                key={item.id}
                onClick={() => setActive(item.id)}
                className={`w-full text-left px-6 py-5 rounded-xl transition-all ${
                  active === item.id
                    ? "bg-background border border-border shadow-sm"
                    : "bg-muted border border-transparent hover:bg-muted/80"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-heading font-bold text-secondary text-[15px]">{item.label}</span>
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                    active === item.id ? "bg-secondary text-secondary-foreground" : "text-muted-foreground"
                  }`}>
                    <item.icon className="w-4 h-4" />
                  </div>
                </div>
                {active === item.id && (
                  <p className="text-muted-foreground text-sm mt-3 leading-relaxed pr-10">{item.desc}</p>
                )}
              </button>
            ))}
          </div>

          {/* Right - Image with overlay */}
          <div className="relative rounded-2xl overflow-hidden min-h-[560px]">
            <img src={fogJewelry} alt="Fog Bandit in action" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/70 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 bg-secondary/50 backdrop-blur-md rounded-xl p-5 border border-primary-foreground/10">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-7 h-7 rounded-lg bg-secondary flex items-center justify-center">
                  <Shield className="w-3.5 h-3.5 text-secondary-foreground" />
                </div>
                <span className="text-primary-foreground/60 text-[11px] font-medium">Active Protection</span>
              </div>
              <h4 className="text-primary-foreground font-heading font-bold text-base">Total visual disruption in seconds</h4>
              <p className="text-primary-foreground/60 text-[13px] mt-1.5 leading-relaxed">
                Fog Bandit fills a room with dense fog almost instantly, reducing
                visibility to near zero and forcing intruders to retreat without
                knowing where anything is.
              </p>
              <div className="flex gap-10 mt-4">
                <div>
                  <span className="text-primary-foreground font-heading font-bold text-xl">0.1s</span>
                  <p className="text-primary-foreground/40 text-[11px] mt-0.5">Reaction Time</p>
                </div>
                <div>
                  <span className="text-primary-foreground font-heading font-bold text-xl">28,000</span>
                  <p className="text-primary-foreground/40 text-[11px] mt-0.5">ft³/min Deployment</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProtectionSection;
