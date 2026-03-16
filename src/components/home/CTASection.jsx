import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MapPin, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function CTASection() {
  return (
    <section className="py-24 md:py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-accent tracking-[0.2em] uppercase text-sm font-body mb-4">Plan Your Visit</p>
            <h2 className="font-heading text-4xl md:text-5xl text-foreground mb-6 leading-tight">
              Ready to experience <span className="italic">Paarl?</span>
            </h2>
            <p className="text-muted-foreground font-body mb-8 leading-relaxed">
              Whether you're exploring the Winelands, attending a wedding, or just stopping over
              before Cape Town — DOTJJ B & B is your perfect base. Secure, comfortable, and genuinely welcoming.
            </p>
            <div className="space-y-3 mb-8">
              <div className="flex items-center gap-3 text-sm font-body text-muted-foreground">
                <Clock className="w-4 h-4 text-primary" />
                <span>Check-in: 14:00 – 18:00 · Check-out: 07:00 – 10:00</span>
              </div>
              <div className="flex items-center gap-3 text-sm font-body text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary" />
                <span>33 Des Pres, 7646 Paarl, South Africa · 44 km from CPT Airport</span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to={createPageUrl("Contact")}>
                <Button size="lg" className="bg-primary hover:bg-primary/90 px-8 py-5 text-base tracking-wide font-body">
                  Make an Enquiry
                </Button>
              </Link>
              <Link to={createPageUrl("Gallery")}>
                <Button size="lg" variant="outline" className="px-8 py-5 text-base tracking-wide font-body">
                  See the Gallery
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="rounded-2xl overflow-hidden shadow-lg"
          >
            <img
              src="https://cf.bstatic.com/xdata/images/hotel/max300/332329805.jpg?k=f745994c33b328fdb73b007e847524188596fefe908c27b1acfd25c7861409d3&o="
              alt="DOTJJ B&B garden"
              className="w-full h-full object-cover aspect-[4/3]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}