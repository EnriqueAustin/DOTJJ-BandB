import React from "react";
import { motion } from "framer-motion";
import { Check, Wifi, Wind, Tv, Coffee, ShowerHead, Refrigerator } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

const rooms = [
  {
    name: "Double Room",
    bed: "1 double bed",
    price: 1150,
    guests: 2,
    image: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/298518221.jpg?k=ecf9af2237673436c9cfe9fcee55cec590e8d8b0a800335539ba0cd39497e444&o=",
    description: "Our comfortable Double Room features a plush double bed dressed in crisp white linen, warm earth-tone décor touches, and all the essentials for a relaxing stay. Enjoy your own private bathroom, air conditioning, and a cozy seating area. Electric blankets available in winter.",
    features: [
      "Double bed", "Private bathroom", "Air conditioning", "Flat-screen TV",
      "Free WiFi", "Refrigerator", "Microwave", "Electric kettle",
      "Hairdryer", "Iron & board", "Wardrobe", "Electric blanket (winter)"
    ],
    tag: "Most Popular",
    cancellation: "Free cancellation · Pay nothing until arrival",
  },
  {
    name: "Single Room",
    bed: "Single bed",
    price: 1035,
    guests: 1,
    image: "https://cf.bstatic.com/xdata/images/hotel/max500/416137099.jpg?k=6e532ae0b046bdd96d7204fedefefed98725b5208d7779c3e45fcd3464ed70fe&o=",
    description: "Perfectly sized for a solo traveller, this well-appointed single room offers everything you need for a comfortable overnight stay or longer visit. Neat, clean, and quiet — with a private bathroom and all the modern conveniences you'd expect.",
    features: [
      "Single bed", "Private bathroom", "Air conditioning", "Flat-screen TV",
      "Free WiFi", "Refrigerator", "Microwave", "Electric kettle",
      "Hairdryer", "Iron & board", "Wardrobe", "Ground floor access"
    ],
    tag: "Best Value",
    cancellation: "Free cancellation · Pay nothing until arrival",
  },
];

const icons = { "Free WiFi": Wifi, "Air conditioning": Wind, "Flat-screen TV": Tv, "Private bathroom": ShowerHead, "Refrigerator": Refrigerator };

export default function Rooms() {
  return (
    <div className="py-16 md:py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-accent tracking-[0.2em] uppercase text-sm font-body mb-4">Accommodations</p>
          <h1 className="font-heading text-4xl md:text-6xl text-foreground mb-4">Rooms & Rates</h1>
          <p className="text-muted-foreground font-body max-w-2xl mx-auto leading-relaxed">
            All rooms include air conditioning, private bathroom, free WiFi, and daily housekeeping.
            Prices include all taxes and charges.
          </p>
        </motion.div>

        {/* Breakfast Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-primary/10 border border-primary/20 rounded-xl p-5 flex items-center gap-4 mb-16"
        >
          <Coffee className="w-8 h-8 text-primary shrink-0" />
          <div>
            <p className="font-heading text-lg text-foreground">Full English/Irish Breakfast Available</p>
            <p className="font-body text-sm text-muted-foreground">A traditional home-cooked breakfast including juice and fresh fruit — served by your friendly host Yolanda.</p>
          </div>
        </motion.div>

        <div className="space-y-16">
          {rooms.map((room, i) => (
            <motion.div
              key={room.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className={`grid md:grid-cols-2 gap-8 md:gap-12 items-start`}
            >
              <div className={i % 2 === 1 ? "md:order-2" : ""}>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-body font-medium px-3 py-1.5 rounded-full">
                    {room.tag}
                  </div>
                </div>
              </div>
              <div className={i % 2 === 1 ? "md:order-1" : ""}>
                <p className="text-muted-foreground font-body text-sm mb-1">{room.bed} · Up to {room.guests} {room.guests === 1 ? "guest" : "guests"}</p>
                <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-3">{room.name}</h2>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="font-heading text-3xl text-primary font-semibold">ZAR {room.price.toLocaleString()}</span>
                  <span className="text-muted-foreground font-body text-sm">/ night · incl. taxes</span>
                </div>
                <p className="text-muted-foreground font-body leading-relaxed mb-6">{room.description}</p>
                <div className="grid grid-cols-2 gap-2.5 mb-6">
                  {room.features.map((f) => (
                    <span key={f} className="flex items-center gap-2 text-sm text-foreground/80 font-body">
                      <Check className="w-3.5 h-3.5 text-primary shrink-0" /> {f}
                    </span>
                  ))}
                </div>
                <p className="text-xs font-body text-primary mb-5">✓ {room.cancellation}</p>
                <Link to={createPageUrl("Contact")}>
                  <Button className="bg-primary hover:bg-primary/90 px-8 py-5 font-body tracking-wide">
                    Enquire About This Room
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* House Rules */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24 bg-card border border-border rounded-2xl p-8"
        >
          <h2 className="font-heading text-2xl text-foreground mb-6">House Rules</h2>
          <div className="grid md:grid-cols-2 gap-4 font-body text-sm text-muted-foreground">
            {[
              "Check-in: 14:00 – 18:00",
              "Check-out: 07:00 – 10:00",
              "No smoking on the property",
              "No parties or events",
              "Pets are not allowed",
              "No age restriction for check-in",
              "Children of any age are welcome",
              "Cots and extra beds not available",
            ].map((rule) => (
              <span key={rule} className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-primary shrink-0" /> {rule}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}