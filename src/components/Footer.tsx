import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

const Footer = () => {
  const categories = [
    { title: "Fruits & Vegetables", items: ["Fresh Fruits", "Fresh Vegetables", "Herbs & Seasonings", "Exotic Fruits"] },
    { title: "Dairy & Breakfast", items: ["Milk", "Bread & Eggs", "Butter & Cheese", "Paneer & Curd"] },
    { title: "Snacks & Beverages", items: ["Chips & Namkeen", "Biscuits & Cookies", "Cold Drinks", "Tea & Coffee"] },
    { title: "Staples", items: ["Atta & Flour", "Rice & Dal", "Oil & Ghee", "Masalas & Spices"] },
  ];

  const howItWorks = [
    { icon: "📱", title: "Open the app", desc: "Choose from 7000+ products across groceries, fresh fruits & veggies" },
    { icon: "🛒", title: "Place an order", desc: "Add your favourite items to the cart & avail the best offers" },
    { icon: "🚀", title: "Get free delivery", desc: "Experience lightning-fast speed & get all your items in 10 minutes" },
  ];

  const footerLinks = {
    company: ["About Us", "Careers", "Blog", "Press"],
    support: ["Help Center", "Safety Center", "Community Guidelines"],
    legal: ["Privacy Policy", "Terms of Service", "Responsible Disclosure"],
  };

  return (
    <footer className="bg-card border-t border-border hidden md:block">
      {/* How It Works Section */}
      <div className="border-b border-border">
        <div className="container max-w-7xl mx-auto px-4 py-12">
          <h3 className="text-xl font-bold text-center text-foreground mb-8">How it Works</h3>
          <div className="grid grid-cols-3 gap-8">
            {howItWorks.map((step, idx) => (
              <div key={idx} className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-accent flex items-center justify-center text-4xl">
                  {step.icon}
                </div>
                <h4 className="font-semibold text-foreground mb-2">{step.title}</h4>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Popular Searches */}
      <div className="border-b border-border">
        <div className="container max-w-7xl mx-auto px-4 py-8">
          <h3 className="text-sm font-semibold text-foreground mb-4">Popular Searches</h3>
          <div className="flex flex-wrap gap-2">
            {["Milk", "Eggs", "Bread", "Rice", "Atta", "Dal", "Onions", "Tomatoes", "Potatoes", "Paneer", "Curd", "Butter"].map((item) => (
              <span key={item} className="px-3 py-1 text-xs bg-muted text-muted-foreground rounded-full hover:bg-accent hover:text-accent-foreground cursor-pointer transition-colors">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="border-b border-border">
        <div className="container max-w-7xl mx-auto px-4 py-8">
          <h3 className="text-sm font-semibold text-foreground mb-4">Categories</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {categories.map((cat) => (
              <div key={cat.title}>
                <h4 className="font-medium text-foreground mb-3 text-sm">{cat.title}</h4>
                <ul className="space-y-2">
                  {cat.items.map((item) => (
                    <li key={item}>
                      <Link to="/" className="text-xs text-muted-foreground hover:text-primary transition-colors">
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <img src={logo} alt="KiranaWorld" className="h-10 mb-4" />
            <p className="text-sm text-muted-foreground mb-4">
              The place that fits all your needs. Crafted with love from <span className="text-primary font-medium">KiranaWorld Team</span> ❤️
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link}>
                  <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link}>
                  <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary" />
                Jamshedpur, Jharkhand
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4 text-primary" />
                +91 98765 43210
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="w-4 h-4 text-primary" />
                support@kiranaworld.in
              </li>
            </ul>

            {/* Download App */}
            <div className="mt-6">
              <h5 className="text-sm font-medium text-foreground mb-3">Download App</h5>
              <div className="flex gap-2">
                <button className="px-3 py-2 bg-foreground text-background rounded-lg text-xs font-medium hover:opacity-80 transition-opacity">
                  Get it on Play Store
                </button>
                <button className="px-3 py-2 bg-foreground text-background rounded-lg text-xs font-medium hover:opacity-80 transition-opacity">
                  Get it on App Store
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-8 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © 2026 KiranaWorld. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {footerLinks.legal.map((link) => (
              <Link key={link} to="/" className="text-xs text-muted-foreground hover:text-primary transition-colors">
                {link}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
