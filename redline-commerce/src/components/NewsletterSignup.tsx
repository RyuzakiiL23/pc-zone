import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";
import { toast } from "sonner";

const NewsletterSignup = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thanks for subscribing!");
    setEmail("");
  };

  return (
    <section className="bg-primary">
      <div className="container py-16 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-3">
          Stay Updated
        </h2>
        <p className="text-primary-foreground/70 mb-8 max-w-md mx-auto">
          Subscribe to our newsletter for exclusive deals, new arrivals, and tech tips.
        </p>
        <form onSubmit={handleSubmit} className="flex max-w-md mx-auto gap-3">
          <input
            type="email"
            required
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 rounded-lg px-4 py-2.5 text-sm bg-primary-foreground text-foreground outline-none"
          />
          <Button type="submit" variant="secondary" className="gap-2 font-semibold">
            <Send className="h-4 w-4" /> Subscribe
          </Button>
        </form>
      </div>
    </section>
  );
};

export default NewsletterSignup;
