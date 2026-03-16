import React from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="font-heading text-2xl mb-2">DOTJJ B & B</h3>
            <p className="text-background/50 font-body text-xs tracking-wide uppercase mb-4">Paarl, South Africa</p>
            <p className="text-background/60 font-body text-sm leading-relaxed">
              A friendly, family-run bed and breakfast in the heart of Paarl's Winelands.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-body text-sm tracking-[0.15em] uppercase mb-4 text-background/80">Explore</h4>
            <div className="space-y-3">
              {[
                { name: "Home", page: "Home" },
                { name: "Rooms", page: "Rooms" },
                { name: "Gallery", page: "Gallery" },
                { name: "Contact", page: "Contact" },
              ].map((link) => (
                <Link
                  key={link.page}
                  to={createPageUrl(link.page)}
                  className="block text-background/50 hover:text-background transition-colors font-body text-sm"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body text-sm tracking-[0.15em] uppercase mb-4 text-background/80">Contact</h4>
            <div className="space-y-3 text-sm font-body text-background/50">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                33 Des Pres, 7646 Paarl, South Africa
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-accent" />
                dotjjbandb@gmail.com
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-accent" />
                Check-in: 14:00 – 18:00
              </p>
            </div>
          </div>

          {/* Nearby */}
          <div>
            <h4 className="font-body text-sm tracking-[0.15em] uppercase mb-4 text-background/80">Nearby</h4>
            <div className="space-y-2 text-sm font-body text-background/50">
              <p>Drakenstein Lion Park — 5 km</p>
              <p>Boschenmeer Golf Course — 2.3 km</p>
              <p>Laborie Wine Estate — 5 min</p>
              <p>Paarl Mountain Reserve — 9 km</p>
              <p>Cape Town Airport — 44 km</p>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/40 font-body text-sm">
            © {new Date().getFullYear()} DOTJJ B & B. All rights reserved.
          </p>
          <p className="text-background/30 font-body text-xs">
            33 Des Pres, 7646 Paarl, South Africa
          </p>
        </div>
      </div>
    </footer>
  );
}