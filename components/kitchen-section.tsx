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

  const kitchenStats = [
    {
      label: "DAILY BOWL CAPACITY",
      value: "64 BOWLS",
      note: "NEVER REPLENISHED MID-SERVICE",
      accent: true,
    },
    {
      label: "SIMMER DURATION",
      value: "360 MINS",
      note: "HOUR 00 TO HOUR 06",
      accent: false,
    },
    {
      label: "FILTRATION PASSES",
      value: "03 PASSES",
      note: "SILK MESH & LINEN STRAINED",
      accent: true,
    },
    {
      label: "WATER SOURCE",
      value: "CATSKILLS",
      note: "UNFILTERED ARTESIAN AQUIFER",
      accent: false,
    },
  ];

  /**
   * The stats strip is 2 columns until `lg`, then 4 columns in a single row.
   * A single `last:border-r-0` (the original approach) only accounts for a
   * one-row layout — once the grid wraps to 2x2 on mobile, item index 1
   * ("SIMMER DURATION") ends up with a stray right-hand divider that
   * doesn't line up with anything. This computes the correct divider per
   * breakpoint instead of relying on DOM-order pseudo-classes.
   */
  const getStatBorderClasses = (index: number) => {
    const isLeftColMobile = index % 2 === 0;
    const isFirstRowMobile = index < 2;
    const isLastDesktop = index === kitchenStats.length - 1;

    const classes = ["border-bone/15"];
    if (isLeftColMobile) classes.push("border-r");
    if (!isLeftColMobile && !isLastDesktop) classes.push("lg:border-r");
    if (isFirstRowMobile) classes.push("border-b", "lg:border-b-0");
    return classes.join(" ");
  };

  return (
    <section
      id="kitchen"
      className="relative py-[clamp(4rem,10vw,8rem)] bg-cast-iron border-b border-copper/20"
    >
      <div className="max-w-7xl mx-auto px-[clamp(1rem,4vw,2rem)]">
        {/* Top Editorial Eyebrow */}
        <div className="max-w-3xl mx-auto text-center mb-[clamp(3rem,8vw,5rem)]">
          <h2 className="font-serif text-[clamp(2rem,7vw,3.75rem)] text-bone font-light mt-[clamp(0.5rem,1.5vw,0.75rem)] mb-[clamp(1rem,3vw,1.5rem)]">
            The SoHo Kitchen &amp; Etiquette
          </h2>
          <p className="font-sans text-[clamp(0.9rem,2.2vw,1.125rem)] text-bone/75 font-light leading-relaxed opacity-80">
            At 482 Greene Street, the kitchen and dining room share a single
            open volume. There is no line noise or shout; only the gentle hum of
            simmering cast iron pots and custom ceramic service.
          </p>
        </div>

        {/* Live Kitchen Statistics Ticker Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-[clamp(0.75rem,3vw,1rem)] bg-cast-iron/90 border border-copper/30 rounded-sm p-[clamp(1.25rem,4vw,2rem)] mb-[clamp(2.5rem,6vw,4rem)] shadow-xl">
          {kitchenStats.map((stat) => (
            <div
              key={stat.label}
              className={`text-center px-2 ${(
                kitchenStats.indexOf(stat)
              )}`}
            >
              <div className="text-[clamp(0.65rem,1.6vw,0.75rem)] text-bone/60 uppercase leading-snug text-nowrap">
                {stat.label}
              </div>
              <div
                className={`font-serif text-[clamp(1.5rem,5vw,2.25rem)] font-light my-[clamp(0.75rem,2vw,1rem)] text-nowrap ${
                  stat.accent ? "text-copper" : "text-bone"
                }`}
              >
                {stat.value}
              </div>
              <div className="text-[clamp(0.6rem,1.5vw,0.6875rem)] text-bone/50 mt-2 leading-snug ">
                {stat.note}
              </div>
            </div>
          ))}
        </div>

        {/* Dining Room Etiquette Cards */}
        <div className="mb-[clamp(2.5rem,6vw,4rem)]">
          <div className="flex flex-wrap items-center justify-between gap-y-2 mb-[clamp(1.5rem,4vw,2rem)] pb-[clamp(0.75rem,2vw,1rem)] border-b border-bone/15">
            <h3 className="font-serif text-[clamp(1.25rem,3.5vw,1.5rem)] text-bone font-light">
              Dining Room Etiquette
            </h3>
            <span className="text-[clamp(0.65rem,1.6vw,0.75rem)] text-copper uppercase">
              482 Greene Street, NYC
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[clamp(1rem,3vw,1.5rem)]">
            {etiquetteRules.map((rule) => {
              const Icon = rule.icon;
              return (
                <div
                  key={rule.title}
                  className="bg-cast-iron/60 border border-bone/15 hover:border-copper/50 p-[clamp(1.25rem,3vw,1.5rem)] rounded-sm transition-all duration-300"
                >
                  <Icon className="w-[clamp(1.1rem,2.5vw,1.25rem)] h-[clamp(1.1rem,2.5vw,1.25rem)] text-copper mb-[clamp(0.75rem,2vw,1rem)]" />
                  <h4 className="font-serif text-[clamp(1rem,2.5vw,1.125rem)] text-bone mb-[clamp(0.4rem,1vw,0.5rem)]">
                    {rule.title}
                  </h4>
                  <p className="font-sans text-[clamp(0.7rem,1.8vw,0.75rem)] text-bone/70 leading-relaxed font-light">
                    {rule.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Chef Quote Banner */}
        <div className="bg-gradient-to-r from-copper/10 via-cast-iron to-copper/10 border border-copper/30 rounded-sm p-[clamp(2rem,6vw,3rem)] text-center">
          <Award className="w-[clamp(1.75rem,4vw,2rem)] h-[clamp(1.75rem,4vw,2rem)] text-copper mx-auto mb-[clamp(0.75rem,2vw,1rem)]" />
          <p className="font-serif text-[clamp(1.25rem,4.5vw,1.875rem)] text-bone italic max-w-3xl mx-auto leading-relaxed opacity-60">
            &ldquo;We cook for the few who know how to listen to their food.
            When you drink broth made with six hours of patience, you taste the
            time itself.&rdquo;
          </p>
          <div className="mt-[clamp(1rem,3vw,1.5rem)] text-[clamp(0.65rem,1.6vw,0.75rem)] text-copper tracking-widest uppercase opacity-40">
            — MARCUS VANCE, CHEF &amp; PROPRIETOR • THE SOUP NYC
          </div>
        </div>
      </div>
    </section>
  );
}