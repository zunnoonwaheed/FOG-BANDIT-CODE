import { useState } from "react";
import { Shield, Timer, EyeOff, ShieldCheck } from "lucide-react";
import sceneResidential from "@/assets/scene-residential.png";
import fogActionSplit from "@/assets/fog-action-split.png";
import fogJewelry from "@/assets/fog-jewelry.png";

const tabs = ["Residential", "Retail", "Jewellery", "Warehouse", "Office", "Logistics"];

const tabImages: Record<string, string> = {
  Residential: sceneResidential,
  Retail: fogActionSplit,
  Jewellery: fogJewelry,
  Warehouse: fogActionSplit,
  Office: fogActionSplit,
  Logistics: fogActionSplit,
};

const features = [
  { icon: Shield, title: "Immediate trigger", desc: "Activates the moment your alarm detects intrusion — no delay, no gap." },
  { icon: Timer, title: "Instant fog deployment", desc: "Fills the space within seconds, removing visibility and control." },
  { icon: EyeOff, title: "Disorientation effect", desc: "Intruders lose direction, awareness, and ability to act." },
  { icon: ShieldCheck, title: "Theft prevention", desc: "Stops incidents before assets are touched — not after loss is recorded." },
];

const HowItWorksSection = () => {
  const [activeTab, setActiveTab] = useState("Residential");

  return (
    <section id="how-it-works" className="py-16 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="section-heading">Stop Crime At The Point Of Entry</h2>
          <p className="section-subtext mt-4">
            Traditional systems alert you after intrusion. Fog Bandit intervenes immediately, shutting down
            movement, visibility, and intent before damage occurs.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 text-sm font-semibold transition-all rounded-xl ${
                activeTab === tab
                  ? "bg-secondary text-secondary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="mt-8 rounded-2xl overflow-hidden">
          <img
            src={tabImages[activeTab]}
            alt={`${activeTab} security scene`}
            className="w-full h-[420px] object-cover"
            loading="lazy"
          />
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f) => (
            <div key={f.title} className="text-left">
              <div className="icon-circle-navy">
                <f.icon className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-bold text-secondary mt-4 text-[17px]">{f.title}</h3>
              <p className="text-muted-foreground text-sm mt-2 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
