import { Apple, Milk, Wheat, Cookie, Sparkles, Home, ChevronRight, Flame } from "lucide-react";

const categories = [
  { 
    name: "Fruits & Vegetables", 
    icon: Apple, 
    bgGradient: "from-emerald-100 to-green-200",
    iconClass: "text-emerald-600",
    isHot: true
  },
  { 
    name: "Dairy & Eggs", 
    icon: Milk, 
    bgGradient: "from-sky-100 to-blue-200",
    iconClass: "text-sky-600",
    isHot: false
  },
  { 
    name: "Atta, Rice & Dal", 
    icon: Wheat, 
    bgGradient: "from-amber-100 to-yellow-200",
    iconClass: "text-amber-600",
    isHot: false
  },
  { 
    name: "Snacks & Beverages", 
    icon: Cookie, 
    bgGradient: "from-orange-100 to-rose-200",
    iconClass: "text-orange-600",
    isHot: true
  },
  { 
    name: "Personal Care", 
    icon: Sparkles, 
    bgGradient: "from-pink-100 to-fuchsia-200",
    iconClass: "text-pink-600",
    isHot: false
  },
  { 
    name: "Household", 
    icon: Home, 
    bgGradient: "from-violet-100 to-purple-200",
    iconClass: "text-violet-600",
    isHot: false
  },
];

const CategoryGrid = () => {
  return (
    <section className="py-6 md:py-10">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-foreground">
              Shop by Category
            </h2>
            <p className="text-sm text-muted-foreground mt-0.5">Browse our wide selection</p>
          </div>
          <button className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
            View All
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3 md:gap-5">
          {categories.map((category, index) => (
            <button
              key={category.name}
              className="relative flex flex-col items-center gap-3 p-4 md:p-5 rounded-3xl bg-card shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2 group overflow-hidden"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Hot Badge */}
              {category.isHot && (
                <div className="absolute top-2 right-2 flex items-center gap-0.5 px-1.5 py-0.5 bg-destructive text-destructive-foreground text-[10px] font-bold rounded-full">
                  <Flame className="w-2.5 h-2.5" />
                  HOT
                </div>
              )}
              
              {/* Icon Container with Gradient */}
              <div className={`relative w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br ${category.bgGradient} flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                <category.icon className={`w-8 h-8 md:w-10 md:h-10 ${category.iconClass} transition-transform duration-300`} />
                {/* Shine effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              
              <span className="text-xs md:text-sm font-semibold text-foreground text-center leading-tight group-hover:text-primary transition-colors">
                {category.name}
              </span>

              {/* Background decoration */}
              <div className="absolute -bottom-4 -right-4 w-16 h-16 rounded-full bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;
