import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import CategoryGrid from "@/components/CategoryGrid";
import DealsBanner from "@/components/DealsBanner";
import ProductSection from "@/components/ProductSection";
import BottomNav from "@/components/BottomNav";
import Footer from "@/components/Footer";
import { popularProducts, kiranaProducts, dailyEssentials } from "@/data/products";

const Index = () => {
  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0 transition-colors duration-500">
      <Header />
      <main>
        <HeroBanner />
        <CategoryGrid />
        <DealsBanner />
        <ProductSection
          title="Popular Near You"
          subtitle="Based on your area preferences"
          products={popularProducts}
        />
        <ProductSection
          title="Fresh From Local Kirana"
          subtitle="Trusted neighborhood stores"
          products={kiranaProducts}
        />
        <ProductSection
          title="Daily Essentials"
          subtitle="Your everyday groceries"
          products={dailyEssentials}
        />
        
        {/* Footer spacing for mobile */}
        <div className="h-4 md:h-0" />
      </main>
      <Footer />
      <BottomNav />
    </div>
  );
};

export default Index;
