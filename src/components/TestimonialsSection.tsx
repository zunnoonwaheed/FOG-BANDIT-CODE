import fogActionSplit from "@/assets/fog-action-split.png";

const testimonials = [
  {
    name: "Patrick Marshall",
    role: "UX Manager at Superhealth",
    initials: "PM",
    quote: "\"Fog Bandit's rapid deployment saved our facility from a smash-and-grab. The sheer speed of the activation left the intruders completely disoriented before they could take anything.\"",
  },
  {
    name: "Rob West",
    role: "CEO of Kingdom Admins",
    initials: "RW",
    quote: "\"The technical support is unmatched. Knowing that our assets are protected by a proactive system gives our entire board incredible peace of mind.\"",
  },
];

const TestimonialsSection = () => {
  return (
    <section id="case-studies" className="py-16 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="section-heading">
            Proven When It <span className="underline decoration-primary decoration-2 underline-offset-4">Matters Most</span>
          </h2>
          <p className="section-subtext mt-4">
            Fog Bandit isn't theoretical, it's been tested in real break-ins where seconds made the difference
            between loss and protection.
          </p>
        </div>

        <div className="mt-12 relative">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-6 items-start">
            {/* Left testimonial card */}
            <div className="bg-background border border-border rounded-2xl p-6 lg:p-8 lg:mt-16 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-secondary font-heading font-bold text-sm">
                  {testimonials[0].initials}
                </div>
                <div>
                  <p className="font-heading font-bold text-secondary text-sm">{testimonials[0].name}</p>
                  <p className="text-muted-foreground text-xs">{testimonials[0].role}</p>
                </div>
              </div>
              <div className="text-secondary text-2xl leading-none mb-3">❝</div>
              <p className="text-muted-foreground text-sm leading-relaxed">{testimonials[0].quote}</p>
              <div className="text-primary text-2xl leading-none mt-3 text-right">❞</div>
            </div>

            {/* Center image */}
            <div className="relative rounded-2xl overflow-hidden w-full lg:w-[300px] h-[420px] shadow-lg">
              <img src={fogActionSplit} alt="Fog Bandit in action" className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 bg-secondary/40 backdrop-blur-xl rounded-xl p-4 border border-primary-foreground/15">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-9 h-9 rounded-full bg-muted/80 flex items-center justify-center text-secondary font-heading font-bold text-[10px]">PP</div>
                  <div>
                    <p className="text-primary-foreground text-xs font-semibold">Pia Pratt</p>
                    <p className="text-primary-foreground/50 text-[10px]">Product Designer at Lightdash</p>
                  </div>
                </div>
                <p className="text-primary-foreground/80 text-xs leading-relaxed">
                  "Technical support is unmatched. Our assets are protected by a proactive
                  system, giving the board peace of mind."
                </p>
              </div>
            </div>

            {/* Right testimonial card */}
            <div className="bg-background border border-border rounded-2xl p-6 lg:p-8 lg:mt-16 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-secondary font-heading font-bold text-sm">
                  {testimonials[1].initials}
                </div>
                <div>
                  <p className="font-heading font-bold text-secondary text-sm">{testimonials[1].name}</p>
                  <p className="text-muted-foreground text-xs">{testimonials[1].role}</p>
                </div>
              </div>
              <div className="text-secondary text-2xl leading-none mb-3">❝</div>
              <p className="text-muted-foreground text-sm leading-relaxed">{testimonials[1].quote}</p>
              <div className="text-primary text-2xl leading-none mt-3 text-right">❞</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
