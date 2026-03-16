import React from "react";
import HeroSection from "../components/home/HeroSection";
import AboutSection from "../components/home/AboutSection";
import FeaturedRooms from "../components/home/FeaturedRooms";
import AmenitiesSection from "../components/home/AmenitiesSection";
import TestimonialsSection from "../components/home/TestimonialsSection";
import CTASection from "../components/home/CTASection";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <AboutSection />
      <FeaturedRooms />
      <AmenitiesSection />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
}