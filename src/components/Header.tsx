import { MapPin, ChevronDown, Search, ShoppingCart, Mic, Bell, Heart, Sun, Moon, Menu } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";
import { useTheme } from "@/contexts/ThemeContext";
import { useCart } from "@/contexts/CartContext";

const Header = () => {
  const [location] = useState("Jamshedpur");
  const { cartCount } = useCart();
  const [wishlistCount] = useState(2);
  const [searchFocused, setSearchFocused] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={`sticky top-0 z-50 transition-all duration-500 ease-out ${
        isScrolled 
          ? 'bg-card/95 backdrop-blur-xl shadow-lg border-b border-border/50' 
          : 'bg-card border-b border-border/30'
      }`}
    >
      {/* Promo Bar - Hides on scroll */}
      <div className={`bg-gradient-to-r from-primary via-primary to-secondary overflow-hidden transition-all duration-500 ${
        isScrolled ? 'max-h-0 py-0' : 'max-h-12 py-1.5'
      }`}>
        <p className="text-center text-xs md:text-sm font-medium text-primary-foreground px-4">
          🎉 Free delivery on orders above ₹199 | Use code: <span className="font-bold">KIRANA50</span> for 50% off!
        </p>
      </div>

      <div className="container max-w-7xl mx-auto px-4 py-3">
        {/* Top Row - Logo, Location, Actions */}
        <div className="flex items-center justify-between gap-3 md:gap-6 mb-3">
          {/* Menu Button (Mobile) */}
          <button className="p-2 rounded-xl hover:bg-muted transition-all duration-200 md:hidden">
            <Menu className="w-5 h-5 text-foreground" />
          </button>

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0 group">
            <div className="relative">
              <img 
                src={logo} 
                alt="KiranaWorld" 
                className="h-10 md:h-12 w-auto transition-transform duration-300 group-hover:scale-105" 
              />
              <div className="absolute -inset-1 bg-primary/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </Link>

          {/* Location Selector */}
          <button className="hidden sm:flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-accent/50 hover:bg-accent transition-all duration-300 flex-1 max-w-xs group border border-transparent hover:border-primary/20">
            <div className="relative">
              <MapPin className="w-4 h-4 text-primary shrink-0 group-hover:animate-bounce" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-secondary rounded-full animate-pulse" />
            </div>
            <div className="text-left min-w-0">
              <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Deliver to</p>
              <p className="text-sm font-semibold text-foreground truncate">{location}</p>
            </div>
            <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0 group-hover:rotate-180 transition-transform duration-300" />
          </button>

          {/* Action Buttons */}
          <div className="flex items-center gap-1 md:gap-2">
            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              className="relative p-2 rounded-xl hover:bg-muted transition-all duration-300 group overflow-hidden"
              aria-label="Toggle theme"
            >
              <div className="relative w-5 h-5">
                <Sun className={`w-5 h-5 text-foreground absolute inset-0 transition-all duration-500 ${
                  theme === 'light' ? 'rotate-0 scale-100 opacity-100' : 'rotate-90 scale-0 opacity-0'
                }`} />
                <Moon className={`w-5 h-5 text-foreground absolute inset-0 transition-all duration-500 ${
                  theme === 'dark' ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'
                }`} />
              </div>
            </button>

            {/* Notifications */}
            <button className="relative p-2 rounded-xl hover:bg-muted transition-all duration-200 hidden sm:flex">
              <Bell className="w-5 h-5 text-foreground" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full animate-pulse" />
            </button>

            {/* Wishlist */}
            <button className="relative p-2 rounded-xl hover:bg-muted transition-all duration-200 hidden sm:flex group">
              <Heart className="w-5 h-5 text-foreground group-hover:text-destructive group-hover:fill-destructive transition-colors" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-destructive text-destructive-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart (Desktop) */}
            <button className="relative hidden md:flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-full font-semibold hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5 transition-all duration-300">
              <ShoppingCart className="w-5 h-5" />
              <span>Cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 w-6 h-6 bg-secondary text-secondary-foreground text-xs font-bold rounded-full flex items-center justify-center animate-bounce shadow-lg">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className={`relative transition-all duration-300 ${searchFocused ? 'scale-[1.02]' : ''}`}>
          <Search className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors duration-200 ${searchFocused ? 'text-primary' : 'text-muted-foreground'}`} />
          <input
            type="text"
            placeholder="Search for groceries, fruits, vegetables..."
            className="search-input pr-12"
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors">
            <Mic className="w-4 h-4 text-primary" />
          </button>
        </div>

        {/* Quick Search Tags */}
        <div className="flex items-center gap-2 mt-3 overflow-x-auto scrollbar-hide pb-1">
          <span className="text-xs text-muted-foreground shrink-0">Popular:</span>
          {["Milk", "Eggs", "Bread", "Rice", "Onions", "Tomatoes"].map((tag) => (
            <button
              key={tag}
              className="px-3 py-1 text-xs font-medium bg-muted hover:bg-accent text-foreground rounded-full transition-all duration-200 hover:scale-105 shrink-0"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
