"use client";

import React, { useState } from "react";
import { PRESS_QUOTES } from "@/lib/data";
import {
  MapPin,
  Clock,
  Train,
  ArrowRight,
  CheckCircle2,
  Award,
  Sparkles,
} from "lucide-react";

export default function FooterSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
    }
  };

  return (
    <footer className="relative bg-cast-iron border-t border-copper/30 pt-24 pb-12 text-bone overflow-hidden">
      {/* Subtle background copper glow */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-copper/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Press Reviews / Quotes Row */}
        <div className="mb-20 pb-16 border-b border-bone/15">
          <div className="flex items-center justify-between mb-8">
            <span className="text-xs tracking-[0.35em] text-copper uppercase">
              CRITICAL ACCLAIM
            </span>
            <span className="text-xs text-bone/50">NEW YORK CITY</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRESS_QUOTES.map((item) => (
              <div
                key={item.source}
                className="bg-cast-iron/80 border border-bone/15 p-6 sm:p-8 rounded-sm flex flex-col justify-between hover:border-copper/40 transition-colors"
              >
                <div>
                  <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-copper/10 border border-copper/30 text-copper text-[10px] mb-4 uppercase">
                    <Award className="w-3 h-3" />
                    <span>{item.badge}</span>
                  </div>
                  <p className="font-serif text-base sm:text-lg text-bone italic leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-bone/10 flex items-center justify-between text-xs">
                  <span className="text-copper font-semibold">
                    {item.source}
                  </span>
                  <span className="text-bone/60">{item.author}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4-Column Editorial Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          {/* Col 1: Brand & Philosophy (span 4) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-full bg-copper/15 border border-copper/40 flex items-center justify-center text-copper font-serif font-semibold text-base">
                S
              </div>
              <span className="font-serif text-xl tracking-wider text-bone font-medium">
                THE SOUP
              </span>
            </div>
            <div className="pt-2 text-xs font-serif text-copper tracking-widest uppercase">
              EST. 2025 • SOHO, MANHATTAN
            </div>
          </div>

          {/* Col 2: Location & Subway Directions (span 3) */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs text-copper uppercase tracking-widest">
              LOCATION & DIRECTIONS
            </div>
            <div className="space-y-2 text-xs font-sans text-bone/80">
              <p className="font-serif text-base text-bone">
                482 Greene Street
              </p>
              <p className="text-bone/60">Between Wooster & Greene St</p>
              <p className="text-bone/60">SoHo, New York, NY 10013</p>
            </div>

            <div className="pt-3 border-t border-bone/10 space-y-1.5 text-xs text-bone/70">
              <div className="flex items-center space-x-2">
                <Train className="w-3.5 h-3.5 text-copper" />
                <span>C / E to Spring St (3 min walk)</span>
              </div>
              <div className="flex items-center space-x-2">
                <Train className="w-3.5 h-3.5 text-copper" />
                <span>6 to Spring St (4 min walk)</span>
              </div>
              <div className="flex items-center space-x-2">
                <Train className="w-3.5 h-3.5 text-copper" />
                <span>N / Q / R / W to Prince St (5 min)</span>
              </div>
            </div>
          </div>

          {/* Col 3: Service Hours (span 2) */}
          <div className="lg:col-span-2 space-y-3">
            <div className="text-xs text-copper uppercase tracking-widest">
              DINNER SERVICE
            </div>
            <div className="space-y-2 text-xs font-sans text-bone/80">
              <div>
                <span className="text-bone font-semibold block">TUE – THU</span>
                <span className="text-bone/60">5:30 PM to 10:00 PM</span>
              </div>
              <div>
                <span className="text-bone font-semibold block">FRI – SAT</span>
                <span className="text-bone/60">5:30 PM to 11:00 PM</span>
              </div>
              <div>
                <span className="text-bone font-semibold block">SUNDAY</span>
                <span className="text-bone/60">5:00 PM to 9:30 PM</span>
              </div>
              <div className="pt-2 text-bone/40">
                <span>MONDAY: CLOSED FOR BONE ROASTING</span>
              </div>
            </div>
          </div>

          {/* Col 4: Newsletter Signup "The Simmer Dispatch" (span 3) */}
          <div className="lg:col-span-3 space-y-4">
            <div className="text-xs text-copper uppercase tracking-widest">
              THE SIMMER DISPATCH
            </div>
            <p className="font-sans text-xs text-bone/70 leading-relaxed">
              Receive a quiet monthly note from Chef Marcus Vance on seasonal
              Catskill mushrooms, heritage poultry arrivals, and private broth
              tastings.
            </p>

            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full bg-cast-iron border border-bone/30 focus:border-copper rounded-sm py-2.5 px-3.5 text-xs text-bone font-sans outline-none transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 bg-copper text-cast-iron hover:bg-bone font-sans font-semibold text-xs tracking-wider uppercase rounded-sm transition-colors flex items-center justify-center space-x-1.5"
                >
                  <span>JOIN DISPATCH</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            ) : (
              <div className="p-4 bg-copper/10 border border-copper rounded-sm text-xs space-y-1">
                <div className="flex items-center space-x-1.5 text-copper">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>DISPATCH CONFIRMED</span>
                </div>
                <p className="text-bone/85">
                  You are on the Greene Street list. Expect our seasonal broth
                  notes once a month.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Copyright & Etiquette Statement */}
        <div className="pt-8 border-t border-bone/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-serif text-bone/40">
          <div>
            © {new Date().getFullYear()} THE SOUP • 482 GREENE STREET, NYC.
          </div>
          <div className="flex items-center space-x-6">
            <span>LUXURY IS PATIENT</span>
            <span>•</span>
            <span>ALL RIGHTS RESERVED.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
