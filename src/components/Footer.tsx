const Footer = () => {
  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-8">
          {/* Brand */}
          <div>
            <h3 className="font-heading font-bold text-secondary text-lg">Fog Bandit</h3>
            <p className="text-muted-foreground text-sm mt-3 leading-relaxed max-w-xs">
              The ultimate high-speed security fogging system. Protecting
              assets and deterring intruders instantly.
            </p>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-heading font-bold text-secondary text-sm mb-4">Company</h4>
            <ul className="space-y-2.5">
              {["About Us", "Products", "Case Studies", "Contact"].map(link => (
                <li key={link}><a href="#" className="text-muted-foreground text-sm hover:text-secondary transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-heading font-bold text-secondary text-sm mb-4">Support</h4>
            <ul className="space-y-2.5">
              {["Installation", "Maintenance", "FAQ", "Warranty"].map(link => (
                <li key={link}><a href="#" className="text-muted-foreground text-sm hover:text-secondary transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-xs">© 2026 Fog Bandit Security Systems. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-muted-foreground text-xs hover:text-secondary transition-colors">Privacy Policy</a>
            <a href="#" className="text-muted-foreground text-xs hover:text-secondary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
