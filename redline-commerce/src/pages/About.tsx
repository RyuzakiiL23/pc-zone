import { MapPin, Phone, Mail, Clock } from "lucide-react";

const About = () => (
  <div className="container py-12">
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">About TechZone</h1>

      <div className="prose prose-sm max-w-none mb-12">
        <p className="text-muted-foreground leading-relaxed text-base">
          Founded in 2020, TechZone has grown to become a leading destination for computers, IT equipment, and ergonomic office furniture.
          Our mission is to provide professionals, gamers, and businesses with the best technology at competitive prices, backed by exceptional customer service.
        </p>
        <p className="text-muted-foreground leading-relaxed text-base mt-4">
          We carefully curate our product selection, partnering with top brands to ensure quality and reliability.
          Whether you're building a home office, upgrading your gaming setup, or equipping an entire team, we've got you covered.
        </p>
      </div>

      {/* Contact Info */}
      <div className="grid sm:grid-cols-2 gap-6 mb-12">
        <div className="rounded-xl border p-6 space-y-4">
          <h2 className="font-bold text-lg">Contact Us</h2>
          <div className="flex items-center gap-3 text-sm">
            <Phone className="h-4 w-4 text-primary shrink-0" />
            <span>+213 555 123 456</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Mail className="h-4 w-4 text-primary shrink-0" />
            <span>contact@techzone.dz</span>
          </div>
          <div className="flex items-start gap-3 text-sm">
            <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <span>123 Tech Street, Bab Ezzouar, Algiers, Algeria</span>
          </div>
        </div>
        <div className="rounded-xl border p-6 space-y-4">
          <h2 className="font-bold text-lg">Working Hours</h2>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-3">
              <Clock className="h-4 w-4 text-primary shrink-0" />
              <div>
                <p className="font-medium">Saturday – Thursday</p>
                <p className="text-muted-foreground">9:00 AM – 7:00 PM</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="h-4 w-4 text-muted shrink-0" />
              <div>
                <p className="font-medium">Friday</p>
                <p className="text-muted-foreground">Closed</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="rounded-xl overflow-hidden border">
        <iframe
          title="Store Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3197.4!2d3.18!3d36.72!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzbCsDQzJzEyLjAiTiAzwrAxMCc0OC4wIkU!5e0!3m2!1sen!2sdz!4v1"
          width="100%"
          height="350"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  </div>
);

export default About;
