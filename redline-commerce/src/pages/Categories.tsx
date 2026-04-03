import { categories } from "@/data/products";
import CategoryCard from "@/components/CategoryCard";

const Categories = () => (
  <div className="container py-12">
    <h1 className="text-3xl font-bold mb-2">All Categories</h1>
    <p className="text-muted-foreground mb-8">Browse our complete collection of IT products and office equipment.</p>
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
      {categories.map((cat, i) => (
        <CategoryCard key={cat.id} category={cat} index={i} />
      ))}
    </div>
  </div>
);

export default Categories;
