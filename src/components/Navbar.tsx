import { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import logo from "@/assets/logo.svg";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Solutions", href: "#solutions" },
  { label: "Products", href: "#products" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "About Us", href: "#about" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="absolute top-0 left-0 right-0 z-50 pt-4 lg:pt-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-background/95 backdrop-blur-md rounded-2xl shadow-lg px-6 lg:px-8 flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-2.5">
            <img src={logo} alt="Fog Bandit" className="h-7 w-auto border-2 border-blue-500 rounded-lg p-1" />
          </a>

          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="text-secondary/80 hover:text-secondary text-sm font-medium transition-colors">
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <a href="#contact" className="text-secondary/80 hover:text-secondary text-sm font-medium transition-colors">Contact Us</a>
            <a href="#quote" className="btn-primary text-sm py-2.5 px-5">
              Get a quote <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden text-secondary">
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="lg:hidden bg-background/95 backdrop-blur-md rounded-2xl mt-2 shadow-lg">
            <div className="px-6 py-5 space-y-3">
              {navLinks.map((link) => (
                <a key={link.label} href={link.href} className="block text-secondary/80 hover:text-secondary text-base font-medium py-1">
                  {link.label}
                </a>
              ))}
              <a href="#quote" className="btn-primary w-full justify-center mt-3">
                Get a quote <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
