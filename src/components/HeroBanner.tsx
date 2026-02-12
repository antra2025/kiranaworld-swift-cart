import { Clock, Truck, Percent, Zap, Shield, Star } from "lucide-react";
import heroImage from "@/assets/hero-groceries.jpg";
import { useState, useEffect } from "react";

const offers = [
  { title: "10-15 min", subtitle: "Express Delivery" },
  { title: "40% OFF", subtitle: "Fresh Fruits" },
  { title: "Free Delivery", subtitle: "Above ₹199" },
];

const HeroBanner = () => {
  const [currentOffer, setCurrentOffer] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentOffer((prev) => (prev + 1) % offers.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden">
      {/* Main Hero */}
      <div className="relative h-56 md:h-80 lg:h-96">
        <img
          src={heroImage}
          alt="Fresh groceries delivery"
          className="w-full h-full object-cover scale-105 animate-[pulse_8s_ease-in-out_infinite]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent" />
        
        <div className="absolute inset-0 flex items-center">
          <div className="container max-w-7xl mx-auto px-4">
            <div className="max-w-lg">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-secondary/90 backdrop-blur-sm rounded-full mb-4 animate-fade-in">
                <Zap className="w-4 h-4 text-secondary-foreground" />
                <span className="text-xs font-bold text-secondary-foreground uppercase tracking-wide">
                  Lightning Fast Delivery
                </span>
              </div>

              <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-card mb-3 md:mb-4 leading-tight">
                Fresh Groceries in{" "}
                <span className="relative inline-block">
                  <span className="text-secondary">10-15 mins</span>
                  <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 100 8" preserveAspectRatio="none">
                    <path d="M0,5 Q25,0 50,5 T100,5" fill="none" stroke="hsl(var(--secondary))" strokeWidth="2" className="animate-[draw_2s_ease-in-out_infinite]" />
                  </svg>
                </span>
              </h1>
              
              <p className="text-card/90 text-sm md:text-lg mb-5 md:mb-6 max-w-md">
                From your trusted local kirana stores to your doorstep – fresh, fast, and affordable!
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button className="group relative px-6 py-3 bg-secondary text-secondary-foreground font-bold rounded-xl overflow-hidden hover:shadow-xl hover:shadow-secondary/30 transition-all duration-300 hover:-translate-y-1">
                  <span className="relative z-10 flex items-center gap-2">
                    Shop Now
                    <Zap className="w-4 h-4 group-hover:animate-pulse" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-secondary via-kirana-yellow to-secondary bg-[length:200%_100%] animate-[shimmer_2s_linear_infinite]" />
                </button>
                
                <button className="px-6 py-3 bg-card/20 backdrop-blur-sm text-card font-semibold rounded-xl border border-card/30 hover:bg-card/30 transition-all duration-300">
                  Explore Deals
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center gap-4 mt-6">
                <div className="flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-kirana-yellow fill-kirana-yellow" />
                  <span className="text-xs text-card font-medium">4.8 Rating</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-card" />
                  <span className="text-xs text-card font-medium">100% Safe</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-card" />
                  <span className="text-xs text-card font-medium">1M+ Deliveries</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Offer Card */}
        <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 hidden sm:block">
          <div className="bg-card/95 backdrop-blur-xl rounded-2xl p-4 shadow-2xl border border-border/50 animate-fade-in">
            <div className="text-center transition-all duration-500">
              <p className="text-2xl md:text-3xl font-extrabold text-primary">{offers[currentOffer].title}</p>
              <p className="text-sm text-muted-foreground">{offers[currentOffer].subtitle}</p>
            </div>
            <div className="flex justify-center gap-1 mt-2">
              {offers.map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${i === currentOffer ? 'bg-primary w-4' : 'bg-muted'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Feature Pills */}
      <div className="bg-card border-b border-border relative">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5" />
        <div className="container max-w-7xl mx-auto px-4 py-4 relative">
          <div className="flex items-center justify-center gap-4 md:gap-8 overflow-x-auto scrollbar-hide">
            <div className="flex items-center gap-2.5 px-4 py-2 bg-accent rounded-2xl shrink-0 hover:scale-105 transition-transform cursor-pointer group">
              <div className="p-1.5 bg-primary/20 rounded-lg">
                <Clock className="w-4 h-4 text-primary group-hover:animate-spin" />
              </div>
              <span className="text-xs md:text-sm font-semibold text-accent-foreground">10-15 min delivery</span>
            </div>
            <div className="flex items-center gap-2.5 px-4 py-2 bg-kirana-orange-light rounded-2xl shrink-0 hover:scale-105 transition-transform cursor-pointer group">
              <div className="p-1.5 bg-secondary/20 rounded-lg">
                <Percent className="w-4 h-4 text-secondary group-hover:animate-bounce" />
              </div>
              <span className="text-xs md:text-sm font-semibold text-foreground">Up to 50% Off</span>
            </div>
            <div className="flex items-center gap-2.5 px-4 py-2 bg-accent rounded-2xl shrink-0 hover:scale-105 transition-transform cursor-pointer group">
              <div className="p-1.5 bg-primary/20 rounded-lg">
                <Truck className="w-4 h-4 text-primary group-hover:animate-pulse" />
              </div>
              <span className="text-xs md:text-sm font-semibold text-accent-foreground">Free delivery ₹199+</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
