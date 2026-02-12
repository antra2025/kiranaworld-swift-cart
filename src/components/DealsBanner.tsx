import { Timer, ArrowRight, Sparkles, Gift, Zap } from "lucide-react";
import { useState, useEffect } from "react";

const DealsBanner = () => {
  const [timeLeft, setTimeLeft] = useState({ hours: 2, minutes: 45, seconds: 30 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) {
          seconds = 59;
          minutes--;
        }
        if (minutes < 0) {
          minutes = 59;
          hours--;
        }
        if (hours < 0) {
          hours = 23;
          minutes = 59;
          seconds = 59;
        }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-4 md:py-8">
      <div className="container max-w-7xl mx-auto px-4">
        {/* Main Deal Banner */}
        <div className="relative rounded-3xl overflow-hidden">
          {/* Animated Background */}
          <div className="absolute inset-0 bg-gradient-to-r from-secondary via-kirana-yellow to-secondary bg-[length:200%_100%] animate-[shimmer_3s_linear_infinite]" />
          
          {/* Pattern Overlay */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 right-0 w-40 h-40 bg-card rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-card rounded-full translate-y-1/2 -translate-x-1/2" />
            <div className="absolute top-1/2 left-1/3 w-20 h-20 bg-card rounded-full opacity-30" />
          </div>

          <div className="relative p-5 md:p-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-5">
              <div className="flex-1 text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-card/20 backdrop-blur-sm rounded-full mb-3">
                  <Zap className="w-4 h-4 text-secondary-foreground animate-pulse" />
                  <span className="text-xs font-bold text-secondary-foreground uppercase tracking-wider">
                    Flash Sale Live
                  </span>
                </div>
                
                <h3 className="text-2xl md:text-4xl font-extrabold text-secondary-foreground mb-2">
                  Up to <span className="text-card">50% OFF</span>
                </h3>
                <p className="text-secondary-foreground/90 text-sm md:text-base mb-4">
                  On fresh fruits, vegetables & daily essentials!
                </p>

                {/* Countdown Timer */}
                <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
                  <Timer className="w-5 h-5 text-secondary-foreground" />
                  <span className="text-sm font-medium text-secondary-foreground">Ends in:</span>
                  <div className="flex items-center gap-1">
                    {[
                      { value: timeLeft.hours, label: 'h' },
                      { value: timeLeft.minutes, label: 'm' },
                      { value: timeLeft.seconds, label: 's' },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center">
                        <span className="bg-card/30 backdrop-blur-sm px-2 py-1 rounded-lg text-lg font-bold text-secondary-foreground min-w-[40px] text-center">
                          {String(item.value).padStart(2, '0')}
                        </span>
                        <span className="text-secondary-foreground font-medium ml-0.5 mr-1">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <button className="group flex items-center gap-2 bg-card text-foreground px-6 py-3 rounded-2xl font-bold text-base hover:bg-card/95 hover:scale-105 transition-all duration-300 shadow-xl shrink-0">
                <Gift className="w-5 h-5 text-secondary" />
                Grab Deal
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Mini Deal Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
          {[
            { title: "Buy 2 Get 1", subtitle: "On Dairy", icon: Gift, color: "from-sky-500 to-cyan-500" },
            { title: "₹50 OFF", subtitle: "First Order", icon: Sparkles, color: "from-violet-500 to-purple-500" },
            { title: "Free Delivery", subtitle: "Above ₹199", icon: Zap, color: "from-emerald-500 to-teal-500" },
            { title: "20% Cashback", subtitle: "On UPI", icon: Timer, color: "from-rose-500 to-pink-500" },
          ].map((deal, i) => (
            <button
              key={i}
              className={`relative overflow-hidden p-3 md:p-4 rounded-2xl bg-gradient-to-br ${deal.color} text-card hover:scale-105 transition-all duration-300 group`}
            >
              <div className="absolute top-0 right-0 w-16 h-16 bg-card/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <deal.icon className="w-6 h-6 mb-2 group-hover:animate-bounce" />
              <p className="font-bold text-sm md:text-base">{deal.title}</p>
              <p className="text-xs opacity-90">{deal.subtitle}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DealsBanner;
