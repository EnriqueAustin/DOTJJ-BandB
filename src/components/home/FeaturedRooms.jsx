import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Wifi, Tv, Wind } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

const rooms = [
  {
    name: "Double Room",
    description: "Comfortable room with a double bed, air conditioning, private bathroom, and all modern conveniences. Perfect for couples or solo travellers.",
    image: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/298518221.jpg?k=ecf9af2237673436c9cfe9fcee55cec590e8d8b0a800335539ba0cd39497e444&o=",
    price: 1150,
    guests: 2,
    tag: "Most Popular",
  },
  {
    name: "Single Room",
    description: "Cosy and well-appointed single room with all essentials including private bathroom, TV, and free WiFi. Ideal for solo travellers.",
    image: "https://cf.bstatic.com/xdata/images/hotel/max500/416137099.jpg?k=6e532ae0b046bdd96d7204fedefefed98725b5208d7779c3e45fcd3464ed70fe&o=",
    price: 1035,
    guests: 1,
    tag: "Best Value",
  },
];

export default function FeaturedRooms() {
  return (
    <section className="py-24 md:py-32 px-6 bg-card">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-accent tracking-[0.2em] uppercase text-sm font-body mb-4">Accommodations</p>
          <h2 className="font-heading text-4xl md:text-5xl text-foreground mb-4">
            Our Rooms
          </h2>
          <p className="text-muted-foreground font-body max-w-xl mx-auto">
            Comfortable, clean, and well-equipped rooms — all rates include taxes and charges
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
          {rooms.map((room, i) => (
            <motion.div
              key={room.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group bg-background rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-body font-medium px-3 py-1 rounded-full">
                  {room.tag}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 text-xs text-muted-foreground font-body mb-3">
                  <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {room.guests} {room.guests === 1 ? "Guest" : "Guests"}</span>
                  <span className="flex items-center gap-1"><Wifi className="w-3.5 h-3.5" /> Free WiFi</span>
                  <span className="flex items-center gap-1"><Wind className="w-3.5 h-3.5" /> A/C</span>
                  <span className="flex items-center gap-1"><Tv className="w-3.5 h-3.5" /> TV</span>
                </div>
                <h3 className="font-heading text-2xl text-foreground mb-2">{room.name}</h3>
                <p className="text-muted-foreground font-body text-sm leading-relaxed mb-4">{room.description}</p>
                <div className="flex items-center justify-between">
                  <p className="font-body">
                    <span className="text-primary font-bold text-xl">ZAR {room.price.toLocaleString()}</span>
                    <span className="text-muted-foreground text-sm"> / night</span>
                  </p>
                  <Link to={createPageUrl("Rooms")}>
                    <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 gap-1 font-body">
                      Details <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}