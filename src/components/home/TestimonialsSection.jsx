import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Yolanda's Guest — Deon",
    location: "South Africa",
    text: "The breakfast was good, and it was prepared and served by a very friendly host - Yolanda. It was great interacting with her and also her dad on the last morning. Truly wonderful hospitality.",
    rating: 5,
  },
  {
    name: "Cheryl",
    location: "South Africa",
    text: "Wonderful friendly host. Safe and comfortable room with electric blankets on the beds — a big plus in winter! Would definitely recommend to anyone visiting Paarl.",
    rating: 5,
  },
  {
    name: "Du",
    location: "United Kingdom",
    text: "True value for money at this tranquil Paarl B&B. Great host and an excellent traditional home cooked breakfast. Exactly what you want after a long journey.",
    rating: 5,
  },
  {
    name: "Karin",
    location: "South Africa",
    text: "The location met our expectation — we were attending a wedding at Laborie Wine Estate, just 5 minutes away. The breakfast was Divine and very Delicious. Selling point for me!",
    rating: 5,
  },
  {
    name: "Stanley",
    location: "South Africa",
    text: "The owner was very friendly and ready to attend to my requests. The place is secure and easily accessible. Highly recommend for anyone visiting the Paarl area.",
    rating: 5,
  },
  {
    name: "Micknor",
    location: "Australia",
    text: "Yolanda was an excellent hostess, providing details of the area around Paarl and suggesting places to visit. Perfect for anyone stopping over near Cape Town.",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 md:py-32 px-6 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary-foreground/70 tracking-[0.2em] uppercase text-sm font-body mb-4">What Our Guests Say</p>
          <h2 className="font-heading text-4xl md:text-5xl mb-2">Rated 8.8 / 10</h2>
          <p className="font-body text-primary-foreground/70">Based on 97 verified reviews</p>
        </motion.div>

        {/* Score bars */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-16 max-w-3xl mx-auto"
        >
          {[
            { label: "Staff", score: "9.4" },
            { label: "Cleanliness", score: "8.9" },
            { label: "Comfort", score: "8.8" },
            { label: "Value", score: "9.0" },
            { label: "Location", score: "8.8" },
            { label: "Facilities", score: "8.5" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-heading text-2xl font-semibold">{s.score}</p>
              <p className="font-body text-xs text-primary-foreground/60">{s.label}</p>
            </div>
          ))}
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 relative"
            >
              <Quote className="w-7 h-7 text-accent/50 mb-3" />
              <div className="flex gap-1 mb-3">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <Star key={idx} className="w-3.5 h-3.5 fill-accent text-accent" />
                ))}
              </div>
              <p className="font-body text-primary-foreground/85 leading-relaxed mb-5 text-sm italic">
                "{t.text}"
              </p>
              <div>
                <p className="font-heading text-base">{t.name}</p>
                <p className="font-body text-xs text-primary-foreground/55">{t.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}