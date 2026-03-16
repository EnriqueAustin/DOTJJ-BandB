import React from "react";
import { motion } from "framer-motion";
import { MapPin, Mail, Clock, Car, Plane } from "lucide-react";
import BookingForm from "../components/contact/BookingForm";

const contactInfo = [
  { icon: MapPin, label: "Address", value: "33 Des Pres, 7646 Paarl, South Africa" },
  { icon: Mail, label: "Email", value: "dotjjbandb@gmail.com" },
  { icon: Clock, label: "Check-in", value: "14:00 – 18:00 (private check-in)" },
  { icon: Clock, label: "Check-out", value: "07:00 – 10:00" },
  { icon: Car, label: "Parking", value: "Free secure off-site parking" },
  { icon: Plane, label: "Airport", value: "44 km from Cape Town International" },
];

export default function Contact() {
  return (
    <div className="py-16 md:py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-accent tracking-[0.2em] uppercase text-sm font-body mb-4">Contact Us</p>
          <h1 className="font-heading text-4xl md:text-6xl text-foreground mb-4">Book Your Stay</h1>
          <p className="text-muted-foreground font-body max-w-xl mx-auto">
            Send us an enquiry and Yolanda will get back to you promptly to confirm your reservation.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="space-y-6 mb-8">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <item.icon className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-body text-xs text-muted-foreground mb-0.5 uppercase tracking-wide">{item.label}</p>
                    <p className="font-body text-sm text-foreground">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Map */}
            <div className="rounded-xl overflow-hidden border border-border">
              <iframe
                src="https://www.openstreetmap.org/export/embed.html?bbox=18.93%2C-33.74%2C18.99%2C-33.70&layer=mapnik&marker=-33.7247%2C18.9565"
                className="w-full h-52 border-0"
                title="DOTJJ B&B location in Paarl"
                loading="lazy"
              />
            </div>
            <p className="text-xs font-body text-muted-foreground mt-2 text-center">
              33 Des Pres, Paarl, 7646
            </p>

            {/* Nearby Attractions */}
            <div className="mt-8 bg-card rounded-xl p-5 border border-border">
              <h3 className="font-heading text-base text-foreground mb-4">Nearby Attractions</h3>
              <div className="space-y-2 text-sm font-body text-muted-foreground">
                {[
                  ["Boschenmeer Golf Course", "2.3 km"],
                  ["Drakenstein Lion Park", "5 km"],
                  ["Laborie Wine Estate", "~5 min"],
                  ["Paarl Mountain Reserve", "9 km"],
                  ["Butterfly World", "9 km"],
                  ["Franschhoek Motor Museum", "14 km"],
                ].map(([place, dist]) => (
                  <div key={place} className="flex justify-between">
                    <span>{place}</span>
                    <span className="text-primary font-medium">{dist}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-2 bg-card rounded-2xl p-8 md:p-10 border border-border"
          >
            <h2 className="font-heading text-2xl text-foreground mb-1">Send an Enquiry</h2>
            <p className="text-muted-foreground font-body text-sm mb-8">
              Fields marked * are required. We'll respond within 24 hours.
            </p>
            <BookingForm />
          </motion.div>
        </div>
      </div>
    </div>
  );
}