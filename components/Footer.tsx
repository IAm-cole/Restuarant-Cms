import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react";
import { restaurantInfo } from "@/data/restaurant";

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-serif font-bold mb-4">
              {restaurantInfo.name}
            </h3>
            <p className="text-stone-400 leading-relaxed">
              Experience authentic Italian cuisine crafted with passion and
              tradition. Every dish tells a story.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <a
                href={`tel:${restaurantInfo.phone}`}
                className="flex items-center gap-3 text-stone-400 hover:text-amber-500 transition-colors"
              >
                <Phone className="w-5 h-5" />
                {restaurantInfo.phone}
              </a>
              <a
                href={`mailto:${restaurantInfo.email}`}
                className="flex items-center gap-3 text-stone-400 hover:text-amber-500 transition-colors"
              >
                <Mail className="w-5 h-5" />
                {restaurantInfo.email}
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Location</h4>
            <div className="flex items-start gap-3 text-stone-400">
              <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
              <p>
                {restaurantInfo.address.street}
                <br />
                {restaurantInfo.address.city}, {restaurantInfo.address.state}{" "}
                {restaurantInfo.address.zip}
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href={restaurantInfo.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-stone-800 hover:bg-amber-600 p-3 rounded-full transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={restaurantInfo.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-stone-800 hover:bg-amber-600 p-3 rounded-full transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={restaurantInfo.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-stone-800 hover:bg-amber-600 p-3 rounded-full transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-8 text-center">
          <p className="text-stone-400">
            &copy; {new Date().getFullYear()} {restaurantInfo.name}. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
