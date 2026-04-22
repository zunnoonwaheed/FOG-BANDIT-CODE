import { useState } from "react";
import banditLogo from "@/assets/bandit-logo.svg";

const inputClass = "mt-1.5 w-full px-0 py-3 border-0 border-b border-border bg-transparent text-sm text-secondary placeholder:text-muted-foreground/60 focus:outline-none focus:border-secondary transition-colors";

const ContactSection = () => {
  const [form, setForm] = useState({ firstName: "", lastName: "", company: "", email: "", requirements: "" });

  return (
    <section id="contact" className="pt-16 lg:pt-24 pb-16 lg:pb-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <img src={banditLogo} alt="Fog Bandit logo" className="w-36 h-auto mb-8" loading="lazy" />
            <h2 className="text-2xl md:text-[28px] font-bold text-secondary tracking-tight font-heading leading-tight">
              If it's worth protecting, it's worth stopping theft properly
            </h2>
            <p className="text-muted-foreground text-[15px] mt-4 leading-relaxed max-w-md">
              Talk to our team and get a Fog Bandit solution tailored to your space. No
              guesswork — just proven protection that works when it matters most.
            </p>
            <div className="mt-10">
              <h4 className="font-heading font-bold text-secondary text-base">Or phone us</h4>
              <p className="text-muted-foreground text-sm mt-2">1800 BANDIT (226348)</p>
              <p className="text-muted-foreground text-sm">+61 2 9999 9999 (outside Australia)</p>
            </div>
          </div>

          {/* Right - Form */}
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-semibold text-secondary">First Name<span className="text-primary">*</span></label>
                <input
                  type="text"
                  placeholder="Enter your first name"
                  value={form.firstName}
                  onChange={e => setForm({...form, firstName: e.target.value})}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-secondary">Last Name<span className="text-primary">*</span></label>
                <input
                  type="text"
                  placeholder="Enter your last name"
                  value={form.lastName}
                  onChange={e => setForm({...form, lastName: e.target.value})}
                  className={inputClass}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-semibold text-secondary">Company<span className="text-primary">*</span></label>
                <input
                  type="text"
                  placeholder="Enter your company name"
                  value={form.company}
                  onChange={e => setForm({...form, company: e.target.value})}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-secondary">Email<span className="text-primary">*</span></label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={e => setForm({...form, email: e.target.value})}
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-semibold text-secondary">Requirements</label>
              <textarea
                placeholder="Tell us about your requirements"
                value={form.requirements}
                onChange={e => setForm({...form, requirements: e.target.value})}
                rows={3}
                className="mt-1.5 w-full px-0 py-3 border-0 border-b border-border bg-transparent text-sm text-secondary placeholder:text-muted-foreground/60 focus:outline-none focus:border-secondary resize-none transition-colors"
              />
            </div>
            <button className="w-full bg-secondary text-secondary-foreground py-3.5 rounded-full font-heading font-bold text-sm hover:opacity-90 transition-opacity mt-2">
              Request a quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
