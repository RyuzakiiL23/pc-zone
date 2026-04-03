import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { ShieldCheck, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

const Checkout = () => {
  const { items, totalPrice, clearCart } = useCart();
  const [step, setStep] = useState(1);

  if (items.length === 0) {
    return (
      <div className="container py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">No items to checkout</h1>
        <Button asChild><Link to="/products">Browse Products</Link></Button>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) { setStep(step + 1); return; }
    toast.success("Order placed successfully! 🎉");
    clearCart();
  };

  return (
    <div className="container py-8 max-w-4xl">
      <Link to="/cart" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-6">
        <ArrowLeft className="h-4 w-4" /> Back to Cart
      </Link>

      {/* Steps */}
      <div className="flex items-center gap-4 mb-8">
        {["Information", "Shipping", "Payment"].map((label, i) => (
          <div key={label} className="flex items-center gap-2">
            <div className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${i + 1 <= step ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}`}>
              {i + 1}
            </div>
            <span className={`text-sm font-medium hidden sm:block ${i + 1 <= step ? "text-foreground" : "text-muted-foreground"}`}>{label}</span>
            {i < 2 && <div className="w-8 h-px bg-border" />}
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-5 gap-8">
        <form onSubmit={handleSubmit} className="md:col-span-3 space-y-4">
          {step === 1 && (
            <>
              <h2 className="text-lg font-bold">Contact Information</h2>
              <input required placeholder="Full Name" className="w-full rounded-lg border px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20" />
              <input required type="email" placeholder="Email" className="w-full rounded-lg border px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20" />
              <input required placeholder="Phone" className="w-full rounded-lg border px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20" />
            </>
          )}
          {step === 2 && (
            <>
              <h2 className="text-lg font-bold">Shipping Address</h2>
              <input required placeholder="Address" className="w-full rounded-lg border px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20" />
              <div className="grid grid-cols-2 gap-4">
                <input required placeholder="City" className="w-full rounded-lg border px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20" />
                <input required placeholder="Postal Code" className="w-full rounded-lg border px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20" />
              </div>
              <input required placeholder="Country" className="w-full rounded-lg border px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20" />
            </>
          )}
          {step === 3 && (
            <>
              <h2 className="text-lg font-bold">Payment</h2>
              <input required placeholder="Card Number" className="w-full rounded-lg border px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20" />
              <div className="grid grid-cols-2 gap-4">
                <input required placeholder="MM/YY" className="w-full rounded-lg border px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20" />
                <input required placeholder="CVV" className="w-full rounded-lg border px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20" />
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
                <ShieldCheck className="h-4 w-4 text-primary" /> Your payment is 100% secure
              </div>
            </>
          )}
          <Button type="submit" size="lg" className="w-full font-semibold">
            {step < 3 ? "Continue" : "Place Order"}
          </Button>
        </form>

        {/* Summary */}
        <div className="md:col-span-2 rounded-xl border p-6 h-fit">
          <h3 className="font-bold mb-4">Order Summary</h3>
          <div className="space-y-3">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="flex justify-between text-sm">
                <span className="text-muted-foreground truncate mr-2">{product.name} × {quantity}</span>
                <span className="font-medium shrink-0">${(product.price * quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div className="border-t mt-4 pt-4 flex justify-between font-bold">
            <span>Total</span>
            <span>${totalPrice.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
