import { ArrowRight, ArrowDown } from "lucide-react";
import productVertical from "@/assets/product-vertical.png";
import product240Ext from "@/assets/product-240-ext.png";
import product240Narrow from "@/assets/product-240-narrow2.png";
import productCeiling from "@/assets/product-ceiling.png";

const ProductsSection = () => {
  return (
    <section id="products" className="py-16 lg:py-24 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="section-heading">
            Engineered To <span className="underline decoration-primary decoration-2 underline-offset-4">Stop Theft</span>, Not Just Report It
          </h2>
          <p className="section-subtext mt-4">
            Every Fog Bandit system is built for speed, reliability, and real-world performance — delivering
            instant protection when alarms alone aren't enough.
          </p>
          <a href="#products" className="btn-outline-red mt-6 inline-flex">
            Explore the Products Range <ArrowDown className="w-4 h-4" />
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[280px]">
          {/* Left - tall */}
          <div className="md:row-span-2 rounded-2xl relative overflow-hidden group">
            <img src={productVertical} alt="Fog Bandit 320 Vertical Mount" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 z-10 flex items-end justify-between">
              <h3 className="text-primary-foreground font-heading font-bold text-lg leading-tight max-w-[180px]">Fog Bandit 320 Vertical Mount</h3>
              <button className="w-10 h-10 rounded-full bg-primary-foreground/15 backdrop-blur-sm flex items-center justify-center shrink-0 ml-3">
                <ArrowRight className="w-4 h-4 text-primary-foreground" />
              </button>
            </div>
          </div>

          {/* Middle top */}
          <div className="rounded-2xl relative overflow-hidden">
            <img src={product240Ext} alt="Fog Bandit 240 DB Extended Nozzle" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 z-10 flex items-end justify-between">
              <h3 className="text-primary-foreground font-heading font-bold text-base leading-tight max-w-[180px]">Fog Bandit 240 DB Extended Nozzle</h3>
              <button className="w-8 h-8 rounded-full bg-primary-foreground/15 backdrop-blur-sm flex items-center justify-center shrink-0 ml-2">
                <ArrowRight className="w-3.5 h-3.5 text-primary-foreground" />
              </button>
            </div>
          </div>

          {/* Middle bottom */}
          <div className="rounded-2xl relative overflow-hidden">
            <img src={product240Narrow} alt="Fog Bandit 240 DB Narrow Nozzle" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 z-10 flex items-end justify-between">
              <h3 className="text-primary-foreground font-heading font-bold text-base leading-tight max-w-[180px]">Fog Bandit 240 DB Narrow Nozzle</h3>
              <button className="w-8 h-8 rounded-full bg-primary-foreground/15 backdrop-blur-sm flex items-center justify-center shrink-0 ml-2">
                <ArrowRight className="w-3.5 h-3.5 text-primary-foreground" />
              </button>
            </div>
          </div>

          {/* Right - tall */}
          <div className="md:row-span-2 md:col-start-3 md:row-start-1 rounded-2xl relative overflow-hidden">
            <img src={productCeiling} alt="Fog Bandit 320 Ceiling Mount" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 z-10 flex items-end justify-between">
              <h3 className="text-primary-foreground font-heading font-bold text-lg leading-tight max-w-[180px]">Fog Bandit 320 Ceiling Mount</h3>
              <button className="w-10 h-10 rounded-full bg-primary-foreground/15 backdrop-blur-sm flex items-center justify-center shrink-0 ml-3">
                <ArrowRight className="w-4 h-4 text-primary-foreground" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
