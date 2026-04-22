import { ArrowRight, ShieldCheck, FileText, Clock, CheckCircle2 } from "lucide-react";
import financeMeeting from "@/assets/finance-meeting.png";

const features = [
  { icon: ShieldCheck, title: "Trust & Reliability", desc: "Partnered with leading industrial financiers." },
  { icon: FileText, title: "Transparent Terms", desc: "No hidden fees, no complex jargon." },
  { icon: Clock, title: "Immediate Coverage", desc: "Deployment begins as soon as finance is approved." },
];

const benefits = [
  "Low monthly installment options",
  "Fixed rates for better financial planning",
  "Rapid approval process for business owners",
];

const FinanceSection = () => {
  return (
    <section className="py-16 lg:py-24 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary tracking-tight font-heading leading-tight">
              Finance Assistance: Professional Protection, Flexible Payments.
            </h2>
            <p className="text-muted-foreground mt-4 text-lg leading-relaxed">
              At Fog Bandit, we believe security should be accessible. Our
              Finance Assistance program allows manageable installments.
            </p>
            <a href="#" className="btn-primary mt-6 inline-flex">
              Apply for Financing <ArrowRight className="w-4 h-4" />
            </a>

            <div className="mt-10 space-y-4">
              {features.map((f) => (
                <div key={f.title} className="bg-background rounded-xl p-5">
                  <div className="icon-circle-navy mb-3">
                    <f.icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-heading font-bold text-secondary text-base">{f.title}</h4>
                  <p className="text-muted-foreground text-sm mt-1">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Image + benefits */}
          <div>
            <div className="rounded-3xl overflow-hidden">
              <img src={financeMeeting} alt="Finance assistance" className="w-full h-[540px] object-cover" loading="lazy" />
            </div>
            <div className="mt-8 space-y-5">
              {benefits.map((b) => (
                <div key={b} className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-secondary-foreground" />
                  </div>
                  <span className="text-base text-secondary font-medium">{b}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinanceSection;
