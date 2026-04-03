import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import type { Category } from "@/data/products";

const CategoryCard = ({ category, index = 0 }: { category: Category; index?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.05 }}
  >
    <Link
      to={`/products?category=${category.slug}`}
      className="group flex flex-col items-center gap-3 rounded-xl border bg-card p-6 text-center shadow-card hover:shadow-elevated hover:border-primary/30 transition-all duration-300"
    >
      <span className="text-4xl">{category.icon}</span>
      <h3 className="font-semibold text-sm">{category.name}</h3>
      <p className="text-xs text-muted-foreground">{category.productCount} products</p>
    </Link>
  </motion.div>
);

export default CategoryCard;
