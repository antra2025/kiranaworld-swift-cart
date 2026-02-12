import { Home, Search, ShoppingCart, ClipboardList, User } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/contexts/CartContext";

const BottomNav = () => {
  const [active, setActive] = useState("home");
  const { cartCount } = useCart();

  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "search", label: "Search", icon: Search },
    { id: "cart", label: "Cart", icon: ShoppingCart, isMain: true },
    { id: "orders", label: "Orders", icon: ClipboardList },
    { id: "profile", label: "Profile", icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
      {/* Blur background */}
      <div className="absolute inset-0 bg-card/95 backdrop-blur-xl border-t border-border shadow-nav" />
      
      <div className="relative flex items-end justify-around px-2 py-1 safe-area-inset-bottom">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            className={`relative flex flex-col items-center justify-center gap-0.5 px-3 py-2 transition-all duration-300 ${
              item.isMain ? '-mt-5' : ''
            }`}
          >
            {/* Main Cart Button */}
            {item.isMain ? (
              <div className={`relative w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-300 ${
                active === item.id 
                  ? 'bg-primary scale-110' 
                  : 'bg-gradient-to-br from-primary to-primary/80'
              }`}>
                <item.icon className="w-6 h-6 text-primary-foreground" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-secondary text-secondary-foreground text-[10px] font-bold rounded-full flex items-center justify-center animate-bounce shadow-lg">
                    {cartCount}
                  </span>
                )}
              </div>
            ) : (
              <>
                <div className={`relative p-2 rounded-xl transition-all duration-300 ${
                  active === item.id 
                    ? 'bg-primary/10' 
                    : 'bg-transparent'
                }`}>
                  <item.icon className={`w-5 h-5 transition-colors duration-300 ${
                    active === item.id ? 'text-primary' : 'text-muted-foreground'
                  }`} />
                  
                  {/* Active indicator dot */}
                  {active === item.id && (
                    <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
                  )}
                </div>
              </>
            )}
            
            <span className={`text-[10px] font-medium transition-colors duration-300 ${
              active === item.id ? 'text-primary' : 'text-muted-foreground'
            } ${item.isMain ? 'mt-1' : ''}`}>
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
