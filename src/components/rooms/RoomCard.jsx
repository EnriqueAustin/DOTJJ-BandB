import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Users, Maximize, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function RoomCard({ room, index }) {
  const isReversed = index % 2 === 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className={`grid md:grid-cols-2 gap-8 md:gap-12 items-center ${
        isReversed ? "md:direction-rtl" : ""
      }`}
    >
      <div className={`${isReversed ? "md:order-2" : ""}`}>
        <div className="aspect-[4/3] rounded-2xl overflow-hidden">
          <img
            src={room.image}
            alt={room.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>
      </div>

      <div className={`${isReversed ? "md:order-1" : ""}`}>
        <p className="text-accent tracking-[0.2em] uppercase text-sm font-body mb-3">
          From ${room.price} / night
        </p>
        <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-4">{room.name}</h2>
        <p className="text-muted-foreground font-body leading-relaxed mb-6">{room.description}</p>

        <div className="flex items-center gap-6 text-sm text-muted-foreground font-body mb-6">
          <span className="flex items-center gap-1.5">
            <Users className="w-4 h-4" /> {room.guests} Guests
          </span>
          <span className="flex items-center gap-1.5">
            <Maximize className="w-4 h-4" /> {room.size}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-8">
          {room.features.map((f) => (
            <span key={f} className="flex items-center gap-2 text-sm text-foreground/80 font-body">
              <Check className="w-4 h-4 text-primary" /> {f}
            </span>
          ))}
        </div>

        <Link to={createPageUrl("Contact")}>
          <Button className="bg-primary hover:bg-primary/90 px-8 py-5 font-body tracking-wide">
            Reserve This Room
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}