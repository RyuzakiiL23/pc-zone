import HeroSection from "@/components/HeroSection";
import CategoryCard from "@/components/CategoryCard";
import ProductCard from "@/components/ProductCard";
import TrustBadges from "@/components/TrustBadges";
import NewsletterSignup from "@/components/NewsletterSignup";
import { categories, products } from "@/data/products";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const Index = () => {
  const bestSellers = products.filter(p => p.badge).slice(0, 4);
  const newArrivals = products.slice(0, 8);

  return (
    <div className="flex flex-col">
      <HeroSection />
      <TrustBadges />

      {/* Categories */}
      <section className="container py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">Shop by Category</h2>
          <Button asChild variant="ghost" className="gap-1 text-primary">
            <Link to="/categories">View All <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {categories.slice(0, 8).map((cat, i) => (
            <CategoryCard key={cat.id} category={cat} index={i} />
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="bg-secondary/30">
        <div className="container py-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Best Sellers</h2>
            <Button asChild variant="ghost" className="gap-1 text-primary">
              <Link to="/products">View All <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="container py-16">
        <div className="rounded-2xl bg-foreground text-background p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-primary font-semibold text-sm">Limited Time Offer</span>
            <h2 className="text-2xl md:text-3xl font-bold mt-2">Up to 30% Off on Laptops</h2>
            <p className="text-background/60 mt-2">Get the latest models at unbeatable prices. Offer ends soon.</p>
          </div>
          <Button asChild size="lg" className="shrink-0 gap-2 font-semibold px-8">
            <Link to="/products?category=laptops">Shop Laptops <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="container pb-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">New Arrivals</h2>
          <Button asChild variant="ghost" className="gap-1 text-primary">
            <Link to="/products">View All <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      <NewsletterSignup />
    </div>
  );
};

export default Index;
