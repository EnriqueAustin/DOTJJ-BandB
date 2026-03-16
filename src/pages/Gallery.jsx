import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const photos = [
  { src: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/298518221.jpg?k=ecf9af2237673436c9cfe9fcee55cec590e8d8b0a800335539ba0cd39497e444&o=", alt: "Cozy bedroom with double bed and red décor", category: "Rooms", span: "md:col-span-2 md:row-span-2" },
  { src: "https://cf.bstatic.com/xdata/images/hotel/max500/416137099.jpg?k=6e532ae0b046bdd96d7204fedefefed98725b5208d7779c3e45fcd3464ed70fe&o=", alt: "Private bathroom with window", category: "Rooms", span: "" },
  { src: "https://cf.bstatic.com/xdata/images/hotel/max500/298524024.jpg?k=8353b1a430992abd8fd6cdc9d7730c500d8f513cf93689216985a3e1fa722387&o=", alt: "Outdoor swimming pool with potted plants", category: "Pool", span: "" },
  { src: "https://cf.bstatic.com/xdata/images/hotel/max300/434088231.jpg?k=c27af6fd28de4b481346f4facf2e7d0cc56b10bf330a6eb9d8367a6d9155c973&o=", alt: "Dining area with table and chairs", category: "Common Areas", span: "" },
  { src: "https://cf.bstatic.com/xdata/images/hotel/max300/332329806.jpg?k=8e6016ef70fe7bdfe22d0f552537f0f3598985c4c8a53f457b1ed2b475f2b152&o=", alt: "Property exterior with garden and patio", category: "Exterior", span: "md:col-span-2" },
  { src: "https://cf.bstatic.com/xdata/images/hotel/max300/434087853.jpg?k=aadd15631e2ce147d75646719c4851805700b8ae5f350f931526704ccfa16bc1&o=", alt: "Healthy breakfast with fruit and granola", category: "Breakfast", span: "" },
  { src: "https://cf.bstatic.com/xdata/images/hotel/max300/434088431.jpg?k=8f321a73a0acdaa17f01a5b4a9a67ab7e5c78e5d31a199f3b4598f767f9cf8b3&o=", alt: "Brick garden walkway", category: "Garden", span: "" },
  { src: "https://cf.bstatic.com/xdata/images/hotel/max300/332329805.jpg?k=f745994c33b328fdb73b007e847524188596fefe908c27b1acfd25c7861409d3&o=", alt: "Tranquil garden seating area", category: "Garden", span: "" },
];

const categories = ["All", "Rooms", "Pool", "Breakfast", "Garden", "Exterior", "Common Areas"];

export default function Gallery() {
  const [selected, setSelected] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All" ? photos : photos.filter(p => p.category === activeCategory);

  const handlePrev = (e) => {
    e.stopPropagation();
    const idx = filtered.findIndex(p => p.src === selected.src);
    setSelected(filtered[(idx - 1 + filtered.length) % filtered.length]);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    const idx = filtered.findIndex(p => p.src === selected.src);
    setSelected(filtered[(idx + 1) % filtered.length]);
  };

  return (
    <div className="py-16 md:py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-accent tracking-[0.2em] uppercase text-sm font-body mb-4">Gallery</p>
          <h1 className="font-heading text-4xl md:text-6xl text-foreground mb-4">DOTJJ B & B in Pictures</h1>
          <p className="text-muted-foreground font-body max-w-xl mx-auto">
            A look inside our comfortable rooms, garden, pool, and home-cooked breakfasts
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-body transition-all ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/70"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {filtered.map((photo, i) => (
            <motion.div
              key={photo.src}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className={`${photo.span} cursor-pointer group overflow-hidden rounded-xl`}
              onClick={() => setSelected(photo)}
            >
              <div className="aspect-[4/3] w-full h-full relative">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-end p-3 opacity-0 group-hover:opacity-100">
                  <span className="text-white text-xs font-body bg-black/50 px-2 py-1 rounded">{photo.category}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-6"
            onClick={() => setSelected(null)}
          >
            <button onClick={() => setSelected(null)} className="absolute top-5 right-5 text-white/70 hover:text-white z-10">
              <X className="w-8 h-8" />
            </button>
            <button onClick={handlePrev} className="absolute left-5 top-1/2 -translate-y-1/2 text-white/70 hover:text-white z-10 bg-white/10 rounded-full p-2">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button onClick={handleNext} className="absolute right-5 top-1/2 -translate-y-1/2 text-white/70 hover:text-white z-10 bg-white/10 rounded-full p-2">
              <ChevronRight className="w-6 h-6" />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={selected.src} alt={selected.alt} className="max-w-full max-h-[80vh] object-contain rounded-lg" />
              <p className="text-white/60 text-sm font-body mt-3">{selected.alt}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}