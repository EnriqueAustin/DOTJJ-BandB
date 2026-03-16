import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Footer from "./components/shared/Footer";

const navLinks = [
  { name: "Home", page: "Home" },
  { name: "Rooms", page: "Rooms" },
  { name: "Gallery", page: "Gallery" },
  { name: "Contact", page: "Contact" },
];

export default function Layout({ children, currentPageName }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isHome = currentPageName === "Home";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPageName]);

  const navBg = isHome && !scrolled
    ? "bg-transparent"
    : "bg-background/95 backdrop-blur-md shadow-sm";
  const textColor = isHome && !scrolled ? "text-white" : "text-foreground";
  const logoColor = isHome && !scrolled ? "text-white" : "text-foreground";

  return (
    <div className="min-h-screen">
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to={createPageUrl("Home")} className={`font-heading text-xl font-medium transition-colors ${logoColor}`}>
            DOTJJ B & B
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.page}
                to={createPageUrl(link.page)}
                className={`font-body text-sm tracking-wide transition-colors hover:opacity-70 ${
                  currentPageName === link.page ? `${textColor} font-medium` : `${textColor} opacity-70`
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link to={createPageUrl("Contact")}>
              <button className={`font-body text-sm tracking-wide px-5 py-2 rounded-full border transition-all hover:scale-105 ${
                isHome && !scrolled
                  ? "border-white/40 text-white hover:bg-white/10"
                  : "border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              }`}>
                Book Now
              </button>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button className={`md:hidden ${textColor}`} onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-background border-t border-border overflow-hidden"
            >
              <div className="px-6 py-6 space-y-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.page}
                    to={createPageUrl(link.page)}
                    className={`block font-body text-base ${
                      currentPageName === link.page ? "text-foreground font-medium" : "text-muted-foreground"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <Link
                  to={createPageUrl("Contact")}
                  className="block text-center font-body text-sm bg-primary text-primary-foreground rounded-full py-3 mt-4"
                >
                  Book Now
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className={isHome ? "" : "pt-20"}>
        {children}
      </main>

      <Footer />
    </div>
  );
}