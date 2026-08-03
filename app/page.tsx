"use client";

import React, { useState, useEffect, useRef } from "react";
import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import StorySection from "@/components/story-section";
import TimelineSection from "@/components/timeline-section";
import MenuSection from "@/components/menu-section";
import FeaturedDishSection from "@/components/featured-dish";
import KitchenSection from "@/components/kitchen-section";
import FooterSection from "@/components/footer-section";
import ReservationModal from "@/components/reservation-modal";
import { Calendar } from "lucide-react";

export default function TheSoupLandingPage() {
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [showFloatingButton, setShowFloatingButton] = useState(false);

  const heroRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let heroPast = false;
    let footerVisible = false;

    const updateVisibility = () => {
      // Show button ONLY if we are past hero AND before footer
      setShowFloatingButton(heroPast && !footerVisible);
    };

    // Observer for Hero Section
    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        // Hero is past when it is NOT intersecting AND its bottom edge is above the top of the viewport
        heroPast = !entry.isIntersecting && entry.boundingClientRect.bottom < 0;
        updateVisibility();
      },
      { threshold: 0 },
    );

    // Observer for Footer Section
    const footerObserver = new IntersectionObserver(
      ([entry]) => {
        footerVisible = entry.isIntersecting;
        updateVisibility();
      },
      { threshold: 0 },
    );

    if (heroRef.current) heroObserver.observe(heroRef.current);
    if (footerRef.current) footerObserver.observe(footerRef.current);

    return () => {
      heroObserver.disconnect();
      footerObserver.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen bg-cast-iron text-bone selection:bg-copper selection:text-cast-iron relative overflow-x-hidden">
      {/* Editorial Header */}
      <Header onOpenReservation={() => setIsReservationOpen(true)} />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero with steam animation & bowl-rim divider */}
        <div ref={heroRef}>
          <HeroSection onOpenReservation={() => setIsReservationOpen(true)} />
        </div>

        {/* 2. Philosophy / Story ("Luxury is Patience") */}
        <StorySection />

        {/* 3. Six Hours Timeline ("The 360-Minute Ritual") */}
        <TimelineSection />

        {/* 4. Signature Menu ("The Offerings") */}
        <MenuSection />

        {/* 5. Featured Dish ("The Greene Street Consommé") */}
        <FeaturedDishSection />

        {/* 6. Kitchen & Philosophy ("The SoHo Kitchen") */}
        <KitchenSection />
      </main>

      {/* 7. Footer & Newsletter ("The Simmer Dispatch") */}
      <div ref={footerRef}>
        <FooterSection />
      </div>

      {/* 8. Interactive NYC Restaurant Reservation Modal / Drawer */}
      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />

      {/* Floating Quick-Reserve Pill (bottom-right) */}
      <button
        onClick={() => setIsReservationOpen(true)}
        className={`fixed bottom-6 right-6 z-30 bg-copper text-cast-iron hover:bg-bone font-sans font-semibold text-xs tracking-widest uppercase px-5 py-3 rounded-full shadow-2xl transition-all duration-500 flex items-center space-x-2 group border border-cast-iron/20 ${
          showFloatingButton
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-10 pointer-events-none"
        }`}
        aria-label="Quick Reserve Table at The Soup"
      >
        <Calendar className="w-3.5 h-3.5 transition-transform group-hover:scale-110" />
        <span>RESERVE SEATING</span>
        <span className="w-1.5 h-1.5 rounded-full bg-cast-iron animate-pulse" />
      </button>
    </div>
  );
}
