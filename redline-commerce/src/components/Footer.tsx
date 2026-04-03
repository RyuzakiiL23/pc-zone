import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="border-t bg-foreground text-background">
    <div className="container py-12">
      <div className="grid gap-8 md:grid-cols-4">
        <div>
          <h3 className="text-lg font-bold mb-4">TechZone</h3>
          <p className="text-sm text-background/60 leading-relaxed">
            Your trusted source for computers, IT equipment, and office furniture. Quality products, competitive prices.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <div className="flex flex-col gap-2">
            <Link to="/" className="text-sm text-background/60 hover:text-primary transition-colors">Home</Link>
            <Link to="/products" className="text-sm text-background/60 hover:text-primary transition-colors">Products</Link>
            <Link to="/categories" className="text-sm text-background/60 hover:text-primary transition-colors">Categories</Link>
            <Link to="/about" className="text-sm text-background/60 hover:text-primary transition-colors">About Us</Link>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Categories</h4>
          <div className="flex flex-col gap-2">
            <Link to="/products?category=laptops" className="text-sm text-background/60 hover:text-primary transition-colors">Laptops</Link>
            <Link to="/products?category=desktops" className="text-sm text-background/60 hover:text-primary transition-colors">Desktops</Link>
            <Link to="/products?category=monitors" className="text-sm text-background/60 hover:text-primary transition-colors">Monitors</Link>
            <Link to="/products?category=furniture" className="text-sm text-background/60 hover:text-primary transition-colors">Office Furniture</Link>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Contact</h4>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 text-sm text-background/60">
              <Phone className="h-4 w-4 text-primary" /> +212 555 123 456
            </div>
            <div className="flex items-center gap-2 text-sm text-background/60">
              <Mail className="h-4 w-4 text-primary" /> contact@pczone.ma
            </div>
            <div className="flex items-center gap-2 text-sm text-background/60">
              <MapPin className="h-4 w-4 text-primary" /> 123 Tech Street, Morocco
            </div>
          </div>
        </div>
      </div>
      <div className="mt-10 pt-6 border-t border-background/10 text-center text-sm text-background/40">
        © 2026 PcZone. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
