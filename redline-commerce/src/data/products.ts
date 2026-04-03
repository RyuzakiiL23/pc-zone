export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  brand: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  specs?: Record<string, string>;
  description?: string;
  badge?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  productCount: number;
}

export const categories: Category[] = [
  { id: "1", name: "Laptops", slug: "laptops", description: "Powerful laptops for work and play", icon: "💻", productCount: 45 },
  { id: "2", name: "Desktops", slug: "desktops", description: "High-performance desktop computers", icon: "🖥️", productCount: 32 },
  { id: "3", name: "Monitors", slug: "monitors", description: "Crystal clear displays", icon: "🖥️", productCount: 28 },
  { id: "4", name: "Office Furniture", slug: "furniture", description: "Ergonomic desks and chairs", icon: "🪑", productCount: 54 },
  { id: "5", name: "Accessories", slug: "accessories", description: "Keyboards, mice, and more", icon: "⌨️", productCount: 120 },
  { id: "6", name: "Networking", slug: "networking", description: "Routers, switches, and cables", icon: "📡", productCount: 38 },
  { id: "7", name: "Storage", slug: "storage", description: "SSDs, HDDs, and NAS solutions", icon: "💾", productCount: 42 },
  { id: "8", name: "Printers", slug: "printers", description: "Inkjet and laser printers", icon: "🖨️", productCount: 22 },
];

export const products: Product[] = [
  {
    id: "1", name: "MacBook Pro 16\" M3 Pro", price: 2499, originalPrice: 2799,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=400&fit=crop",
    category: "laptops", brand: "Apple", rating: 4.9, reviews: 234, inStock: true, badge: "Best Seller",
    specs: { Processor: "Apple M3 Pro", RAM: "18 GB", Storage: "512 GB SSD", Display: "16.2\" Liquid Retina XDR" },
    description: "The most advanced MacBook Pro ever. With the blazing-fast M3 Pro chip, the 16-inch MacBook Pro delivers exceptional performance."
  },
  {
    id: "2", name: "Dell XPS 15 (2024)", price: 1899, originalPrice: 2199,
    image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&h=400&fit=crop",
    category: "laptops", brand: "Dell", rating: 4.7, reviews: 189, inStock: true, badge: "New",
    specs: { Processor: "Intel Core i9-13900H", RAM: "32 GB", Storage: "1 TB SSD", Display: "15.6\" OLED 3.5K" },
    description: "The Dell XPS 15 combines stunning design with incredible performance for creators and professionals."
  },
  {
    id: "3", name: "LG UltraFine 32\" 4K Monitor", price: 699,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&h=400&fit=crop",
    category: "monitors", brand: "LG", rating: 4.6, reviews: 156, inStock: true,
    specs: { Resolution: "3840x2160", Panel: "IPS", "Refresh Rate": "60Hz", Ports: "USB-C, HDMI, DP" },
    description: "Professional-grade 4K monitor with exceptional color accuracy and USB-C connectivity."
  },
  {
    id: "4", name: "Herman Miller Aeron Chair", price: 1395, originalPrice: 1595,
    image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=600&h=400&fit=crop",
    category: "furniture", brand: "Herman Miller", rating: 4.8, reviews: 312, inStock: true, badge: "Popular",
    specs: { Material: "8Z Pellicle", Adjustments: "Fully Adjustable", Warranty: "12 Years", Size: "B (Medium)" },
    description: "The gold standard in ergonomic office seating. Designed for all-day comfort."
  },
  {
    id: "5", name: "Logitech MX Master 3S", price: 99,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&h=400&fit=crop",
    category: "accessories", brand: "Logitech", rating: 4.7, reviews: 567, inStock: true,
    specs: { Sensor: "8000 DPI", Battery: "70 days", Connectivity: "Bluetooth + USB-C", Buttons: "7" },
    description: "The ultimate wireless mouse for productivity. Precision scrolling on any surface."
  },
  {
    id: "6", name: "Custom Gaming PC - RTX 4080", price: 2899, originalPrice: 3299,
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&h=400&fit=crop",
    category: "desktops", brand: "Custom Build", rating: 4.9, reviews: 87, inStock: true, badge: "Hot Deal",
    specs: { Processor: "AMD Ryzen 9 7950X", GPU: "RTX 4080 16GB", RAM: "64 GB DDR5", Storage: "2 TB NVMe SSD" },
    description: "Ultimate gaming and content creation desktop with top-tier components."
  },
  {
    id: "7", name: "Samsung 980 Pro 2TB NVMe", price: 179,
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600&h=400&fit=crop",
    category: "storage", brand: "Samsung", rating: 4.8, reviews: 423, inStock: true,
    specs: { Capacity: "2 TB", Speed: "7000 MB/s Read", Interface: "PCIe 4.0", Form: "M.2 2280" },
    description: "Blazing-fast NVMe SSD with PCIe 4.0 speed for demanding workloads."
  },
  {
    id: "8", name: "Standing Desk - Electric Adjustable", price: 599, originalPrice: 799,
    image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600&h=400&fit=crop",
    category: "furniture", brand: "FlexiSpot", rating: 4.5, reviews: 198, inStock: true, badge: "Sale",
    specs: { Height: "28\" - 47.6\"", Motor: "Dual Motor", Weight: "355 lbs capacity", Surface: "60\" x 30\"" },
    description: "Motorized sit-stand desk for a healthier work lifestyle."
  },
  {
    id: "9", name: "Mechanical Keyboard - Cherry MX", price: 149,
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=600&h=400&fit=crop",
    category: "accessories", brand: "Keychron", rating: 4.6, reviews: 345, inStock: true,
    specs: { Switches: "Cherry MX Brown", Layout: "75%", Backlight: "RGB", Connectivity: "Wireless + USB-C" },
    description: "Premium mechanical keyboard with hot-swappable switches and wireless connectivity."
  },
  {
    id: "10", name: "HP LaserJet Pro MFP", price: 399,
    image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=600&h=400&fit=crop",
    category: "printers", brand: "HP", rating: 4.4, reviews: 112, inStock: true,
    specs: { Type: "Laser", Functions: "Print/Scan/Copy", Speed: "30 ppm", Connect: "WiFi + Ethernet" },
    description: "Reliable all-in-one laser printer for small businesses."
  },
  {
    id: "11", name: "ASUS ROG Swift 27\" 240Hz", price: 799,
    image: "https://images.unsplash.com/photo-1616763355548-1b606f439f86?w=600&h=400&fit=crop",
    category: "monitors", brand: "ASUS", rating: 4.8, reviews: 201, inStock: true, badge: "Gaming",
    specs: { Resolution: "2560x1440", Panel: "IPS", "Refresh Rate": "240Hz", "Response Time": "1ms" },
    description: "Ultimate gaming monitor with 240Hz refresh rate and stunning visuals."
  },
  {
    id: "12", name: "Ubiquiti UniFi Dream Router", price: 199,
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&h=400&fit=crop",
    category: "networking", brand: "Ubiquiti", rating: 4.5, reviews: 156, inStock: true,
    specs: { WiFi: "WiFi 6", Ports: "4x GbE", Coverage: "2000 sq ft", Security: "IDS/IPS" },
    description: "Enterprise-grade networking made simple for homes and small offices."
  },
];
