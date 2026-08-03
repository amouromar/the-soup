"use client";

import React from "react";
import { motion } from "motion/react";
import {
  Flame,
  Clock,
  ShieldCheck,
  Sparkles,
  VolumeX,
  EyeOff,
  Thermometer,
  Award,
} from "lucide-react";

export default function KitchenSection() {
  const etiquetteRules = [
    {
      icon: VolumeX,
      title: "Quiet Dining Sanctuary",
      description:
        "The dining room is designed for low-decibel, intentional conversation. We ask that cell phones be silenced before entering 482 Greene Street.",
    },
    {
      icon: EyeOff,
      title: "No Flash Photography",
      description:
        "We encourage enjoying the bowl with your eyes and palate first. Flash lighting disrupts the candlelit amber glow of the dining room.",
    },
    {
      icon: Thermometer,
      title: "84°C Immediate Tasting",
      description:
        "Consommé is served at exactly 84°C—the precise temperature where beef collagen aroma is most volatile. Sip within the first three minutes of arrival.",
    },
    {
      icon: Clock,
      title: "Unhurried Seating",
      description:
        "There are no table turns or rush. Your reservation guarantees your seat at the Broth Bar or Dining Room for a full 90-minute restorative seating.",
    },
  ];

  return (
    <section
      id="kitchen"
      className="relative py-24 sm:py-32 bg-cast-iron border-b border-copper/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Eyebrow */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-bone font-light mt-3 mb-6">
            The SoHo Kitchen & Etiquette
          </h2>
          <p className="font-sans text-base sm:text-lg text-bone/75 font-light leading-relaxed opacity-80">
            At 482 Greene Street, the kitchen and dining room share a single
            open volume. There is no line noise or shout; only the gentle hum of
            simmering cast iron pots and custom ceramic service.
          </p>
        </div>

        {/* Live Kitchen Statistics Ticker Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-cast-iron/90 border border-copper/30 rounded-sm p-6 sm:p-8 mb-16 shadow-xl">
          <div className="text-center border-r border-bone/15 last:border-r-0">
            <div className="text-xs text-bone/60 uppercase">
              DAILY BOWL CAPACITY
            </div>
            <div className="font-serif text-3xl sm:text-4xl text-copper font-light my-4">
              64 BOWLS
            </div>
            <div className="text-[10px] text-bone/50 mt-2">
              NEVER REPLENISHED MID-SERVICE
            </div>
          </div>

          <div className="text-center border-r border-bone/15 lg:border-r last:border-r-0">
            <div className="text-xs text-bone/60 uppercase">
              SIMMER DURATION
            </div>
            <div className="font-serif text-3xl sm:text-4xl text-bone font-light my-4">
              360 MINS
            </div>
            <div className="text-[11px] text-bone/50 mt-2">
              HOUR 00 TO HOUR 06
            </div>
          </div>

          <div className="text-center border-r border-bone/15 last:border-r-0">
            <div className="text-xs text-bone/60 uppercase">
              FILTRATION PASSES
            </div>
            <div className="font-serif text-3xl sm:text-4xl text-copper font-light my-4">
              03 PASSES
            </div>
            <div className="text-[11px] text-bone/50 mt-2">
              SILK MESH & LINEN STRAINED
            </div>
          </div>

          <div className="text-center">
            <div className="text-xs text-bone/60 uppercase">WATER SOURCE</div>
            <div className="font-serif text-3xl sm:text-4xl text-bone font-light my-4">
              CATSKILLS
            </div>
            <div className="text-[11px] text-bone/50 mt-2">
              UNFILTERED ARTESIAN AQUIFER
            </div>
          </div>
        </div>

        {/* Dining Room Etiquette Cards */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-bone/15">
            <h3 className="font-serif text-2xl text-bone font-light">
              Dining Room Etiquette
            </h3>
            <span className="text-xs text-copper uppercase">
              482 Greene Street, NYC
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {etiquetteRules.map((rule) => {
              const Icon = rule.icon;
              return (
                <div
                  key={rule.title}
                  className="bg-cast-iron/60 border border-bone/15 hover:border-copper/50 p-6 rounded-sm transition-all duration-300"
                >
                  <Icon className="w-5 h-5 text-copper mb-4" />
                  <h4 className="font-serif text-lg text-bone mb-2">
                    {rule.title}
                  </h4>
                  <p className="font-sans text-xs text-bone/70 leading-relaxed font-light">
                    {rule.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Chef Quote Banner */}
        <div className="bg-gradient-to-r from-copper/10 via-cast-iron to-copper/10 border border-copper/30 rounded-sm p-8 sm:p-12 text-center">
          <Award className="w-8 h-8 text-copper mx-auto mb-4" />
          <p className="font-serif text-2xl sm:text-3xl text-bone italic max-w-3xl mx-auto leading-relaxed opacity-60">
            &ldquo;We cook for the few who know how to listen to their food.
            When you drink broth made with six hours of patience, you taste the
            time itself.&rdquo;
          </p>
          <div className="mt-6 text-xs text-copper tracking-widest uppercase opacity-40">
            — MARCUS VANCE, CHEF & PROPRIETOR • THE SOUP NYC
          </div>
        </div>
      </div>
    </section>
  );
}
