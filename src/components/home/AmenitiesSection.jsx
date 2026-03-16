import React from "react";
import { motion } from "framer-motion";
import { Waves, Wifi, Car, Coffee, Tv, Wind, ShowerHead, UtensilsCrossed } from "lucide-react";

const amenities = [
  { icon: Coffee, title: "Full Breakfast", desc: "Traditional Full English/Irish breakfast served daily" },
  { icon: Waves, title: "Outdoor Pool", desc: "Seasonal swimming pool with lounge area" },
  { icon: Wifi, title: "Free WiFi", desc: "Good free WiFi throughout the property (39 Mbps)" },
  { icon: Car, title: "Free Parking", desc: "Secure free off-site parking available" },
  { icon: Wind, title: "Air Conditioning", desc: "All rooms fully air-conditioned for your comfort" },
  { icon: ShowerHead, title: "Private Bathrooms", desc: "En-suite private bathroom in every room" },
  { icon: Tv, title: "Flat-screen TV", desc: "Flat-screen TV with selected channels" },
  { icon: UtensilsCrossed, title: "Room Amenities", desc: "Fridge, microwave, kettle and iron in every room" },
];

export default function AmenitiesSection() {
  return (
    <section className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-accent tracking-[0.2em] uppercase text-sm font-body mb-4">What's Included</p>
          <h2 className="font-heading text-4xl md:text-5xl text-foreground mb-4">
            Facilities & Amenities
          </h2>
          <p className="text-muted-foreground font-body max-w-xl mx-auto">
            Everything you need for a comfortable and enjoyable stay
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {amenities.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="text-center group"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center transition-colors group-hover:bg-primary/20">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading text-lg text-foreground mb-1">{item.title}</h3>
              <p className="text-muted-foreground text-sm font-body">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Pool Photo Strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { src: "https://cf.bstatic.com/xdata/images/hotel/max500/298524024.jpg?k=8353b1a430992abd8fd6cdc9d7730c500d8f513cf93689216985a3e1fa722387&o=", alt: "Swimming pool" },
            { src: "https://cf.bstatic.com/xdata/images/hotel/max300/434087853.jpg?k=aadd15631e2ce147d75646719c4851805700b8ae5f350f931526704ccfa16bc1&o=", alt: "Breakfast" },
            { src: "https://cf.bstatic.com/xdata/images/hotel/max300/434088431.jpg?k=8f321a73a0acdaa17f01a5b4a9a67ab7e5c78e5d31a199f3b4598f767f9cf8b3&o=", alt: "Garden path" },
            { src: "https://cf.bstatic.com/xdata/images/hotel/max300/434088231.jpg?k=c27af6fd28de4b481346f4facf2e7d0cc56b10bf330a6eb9d8367a6d9155c973&o=", alt: "Dining area" },
          ].map((img, i) => (
            <div key={i} className="aspect-square rounded-xl overflow-hidden">
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}