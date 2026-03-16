import React from "react";
import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-accent tracking-[0.2em] uppercase text-sm font-body mb-4">About Us</p>
          <h2 className="font-heading text-4xl md:text-5xl text-foreground mb-6 leading-tight">
            A warm welcome in <span className="italic">beautiful Paarl</span>
          </h2>
          <div className="w-16 h-[1px] bg-accent mb-8" />
          <p className="text-muted-foreground font-body leading-relaxed mb-6">
            Nestled in the charming town of Paarl in South Africa's Western Cape, DOTJJ B & B is a
            family-run bed and breakfast offering warm, personal hospitality that keeps guests coming back.
            Your host Yolanda takes pride in making every guest feel right at home.
          </p>
          <p className="text-muted-foreground font-body leading-relaxed mb-6">
            We offer comfortable, air-conditioned rooms with private bathrooms, free WiFi, and everything
            you need for a restful stay — whether you're here for business, a wedding, or exploring the
            beautiful Winelands.
          </p>
          <p className="text-muted-foreground font-body leading-relaxed">
            Just 44 km from Cape Town International Airport and minutes from Laborie Wine Estate,
            Boschenmeer Golf Course and the stunning Paarl Mountain Nature Reserve.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-2xl overflow-hidden">
            <img
              src="https://cf.bstatic.com/xdata/images/hotel/max300/332329806.jpg?k=8e6016ef70fe7bdfe22d0f552537f0f3598985c4c8a53f457b1ed2b475f2b152&o="
              alt="DOTJJ B&B exterior and patio in Paarl"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-lg">
            <p className="font-heading text-3xl font-semibold">8.8</p>
            <p className="font-body text-sm opacity-90">Guest rating · 97 reviews</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}