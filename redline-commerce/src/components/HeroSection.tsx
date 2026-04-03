import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-tech.jpg";

const HeroSection = () => (
  <section className="relative overflow-hidden">
    <div className="absolute inset-0">
      <img src={heroImage} alt="Tech workspace" className="h-full w-full object-cover" width={1920} height={1080} />
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40" />
    </div>
    <div className="container relative z-10 py-24 md:py-36">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-xl"
      >
        <span className="inline-block rounded-full bg-primary/20 px-4 py-1.5 text-xs font-semibold text-primary mb-6 border border-primary/30">
          New Arrivals 2026
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-background leading-[1.1] mb-6">
          Your Tech,<br />
          <span className="text-primary">Elevated.</span>
        </h1>
        <p className="text-lg text-background/70 mb-8 max-w-md leading-relaxed">
          Premium computers, IT equipment, and office furniture. Everything you need to build the perfect workspace.
        </p>
        <div className="flex gap-4">
          <Button asChild size="lg" className="gap-2 font-semibold text-base px-8">
            <Link to="/products">
              Shop Now <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="font-semibold text-base px-8 border-background/30 text-background hover:bg-background/10 hover:text-background">
            <Link to="/categories">Browse Categories</Link>
          </Button>
        </div>
      </motion.div>
    </div>
  </section>
);

export default HeroSection;
