"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Calendar,
  Users,
  Clock,
  CheckCircle2,
  Sparkles,
  MapPin,
  MessageSquare,
  Share2,
  ArrowRight,
  User,
  Phone,
  Mail,
  Award,
} from "lucide-react";

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ReservationModal({
  isOpen,
  onClose,
}: ReservationModalProps) {
  // Generate next 14 dinner dates (Tue-Sun)
  const [selectedDate, setSelectedDate] = useState<string>("Tomorrow, 6:00 PM");
  const [guests, setGuests] = useState<number>(2);
  const [seatingArea, setSeatingArea] = useState<"bar" | "table">("bar");
  const [timeSlot, setTimeSlot] = useState<string>("6:00 PM");
  const [guestName, setGuestName] = useState<string>("Elena Vance");
  const [phone, setPhone] = useState<string>("(212) 555-0184");
  const [email, setEmail] = useState<string>("elena@Greene-nyc.com");
  const [dietaryNotes, setDietaryNotes] = useState<string>(
    "Gluten-free preference",
  );
  const [isConfirmed, setIsConfirmed] = useState<boolean>(false);
  const [bookingReference, setBookingReference] =
    useState<string>("#GREENE-8842-NY");

  if (!isOpen) return null;

  const datesList = [
    {
      label: "TUE AUG 05",
      sub: "Tomorrow",
      slots: ["5:30 PM", "6:00 PM", "7:30 PM", "9:15 PM"],
    },
    {
      label: "WED AUG 06",
      sub: "Wednesday",
      slots: ["5:30 PM", "6:00 PM", "6:45 PM", "8:15 PM"],
    },
    {
      label: "THU AUG 07",
      sub: "Thursday",
      slots: ["6:00 PM", "7:30 PM", "8:15 PM", "9:15 PM"],
    },
    {
      label: "FRI AUG 08",
      sub: "Friday",
      slots: ["5:30 PM", "6:45 PM", "8:15 PM"],
    },
    {
      label: "SAT AUG 09",
      sub: "Saturday",
      slots: ["6:00 PM", "7:30 PM", "9:15 PM"],
    },
    {
      label: "SUN AUG 10",
      sub: "Sunday",
      slots: ["5:30 PM", "6:00 PM", "7:30 PM"],
    },
  ];

  const timeSlotsList = [
    "5:30 PM",
    "6:00 PM",
    "6:45 PM",
    "7:30 PM",
    "8:15 PM",
    "9:15 PM",
  ];

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    // Generate randomized booking ID
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setBookingReference(`#GREENE-${randomNum}-NY`);
    setIsConfirmed(true);
  };

  const handleReset = () => {
    setIsConfirmed(false);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-cast-iron/90 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative z-10 w-full max-w-3xl bg-cast-iron border border-copper/60 rounded-sm shadow-2xl overflow-hidden my-8"
        >
          {/* Top Header Bar */}
          <div className="bg-gradient-to-r from-cast-iron via-[#2A1E16] to-cast-iron px-6 py-5 border-b border-bone/15 flex items-center justify-between">
            <div>
              <span className="text-xs text-copper uppercase tracking-widest block">
                482 GREENE STREET, SOHO, NYC
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-bone font-light mt-0.5">
                {isConfirmed ? "Reservation Confirmed" : "Reserve Your Seating"}
              </h3>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-bone/60 hover:text-copper transition-colors rounded-sm border border-bone/10 hover:border-copper"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {!isConfirmed ? (
            /* Reservation Configuration Form */
            <form onSubmit={handleConfirm} className="p-6 sm:p-8 space-y-8">
              {/* Step 1: Seating Area */}
              <div>
                <label className="block text-xs text-bone/70 uppercase tracking-widest mb-3">
                  1. SELECT SEATING AREA AT GREENE STREET
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setSeatingArea("bar")}
                    className={`p-4 rounded-sm border text-left transition-all ${
                      seatingArea === "bar"
                        ? "bg-copper text-cast-iron border-copper shadow-md font-medium"
                        : "bg-cast-iron border-bone/20 text-bone hover:border-copper/60"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-lg">The Broth Bar</span>
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-black/10">
                        6 SEATS
                      </span>
                    </div>
                    <p className="font-sans text-xs mt-1 opacity-80">
                      Chef-facing oak counter. Watch the 60-minute clarification
                      & ladle service up close.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSeatingArea("table")}
                    className={`p-4 rounded-sm border text-left transition-all ${
                      seatingArea === "table"
                        ? "bg-copper text-cast-iron border-copper shadow-md font-medium"
                        : "bg-cast-iron border-bone/20 text-bone hover:border-copper/60"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-lg">
                        Main Dining Room
                      </span>
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-black/10">
                        QUIET TABLES
                      </span>
                    </div>
                    <p className="font-sans text-xs mt-1 opacity-80">
                      Candlelit stoneware tables designed for intimate,
                      low-decibel dinner conversation.
                    </p>
                  </button>
                </div>
              </div>

              {/* Step 2: Party Size & Date Selector */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {/* Guests */}
                <div className="md:col-span-5">
                  <label className="block text-xs text-bone/70 uppercase tracking-widest mb-3">
                    2. GUESTS
                  </label>
                  <div className="grid grid-cols-6 gap-2">
                    {[1, 2, 3, 4, 5, 6].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setGuests(num)}
                        className={`py-3 rounded-sm text-sm border transition-all ${
                          guests === num
                            ? "bg-copper text-cast-iron border-copper font-semibold"
                            : "bg-cast-iron border-bone/20 text-bone hover:border-copper/60"
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Date Selection */}
                <div className="md:col-span-7">
                  <label className="block text-xs text-bone/70 uppercase tracking-widest mb-3">
                    3. SELECT DATE
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {datesList.slice(0, 3).map((d) => (
                      <button
                        key={d.label}
                        type="button"
                        onClick={() => setSelectedDate(`${d.sub}, ${d.label}`)}
                        className={`p-2.5 rounded-sm border text-center transition-all ${
                          selectedDate.includes(d.label)
                            ? "bg-copper text-cast-iron border-copper font-semibold"
                            : "bg-cast-iron border-bone/20 text-bone hover:border-copper/60"
                        }`}
                      >
                        <div className="text-[11px]">{d.label}</div>
                        <div className="text-[10px] font-sans opacity-75">
                          {d.sub}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Step 3: Time Slot */}
              <div>
                <label className="block text-xs text-bone/70 uppercase tracking-widest mb-3">
                  4. SELECT DINNER SEATING TIME
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {timeSlotsList.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`py-2.5 rounded-sm text-xs border transition-all ${
                        timeSlot === slot
                          ? "bg-copper text-cast-iron border-copper font-semibold"
                          : "bg-cast-iron border-bone/20 text-bone hover:border-copper/60"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 4: Guest Details & Dietary Notes */}
              <div className="pt-4 border-t border-bone/15">
                <label className="block text-xs text-bone/70 uppercase tracking-widest mb-4">
                  5. GUEST DETAILS & DIETARY PREFERENCES
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                  {/* Full Name */}
                  <div>
                    <label className="block text-[11px] text-bone/60 mb-1">
                      FULL NAME <span className="text-copper">*</span>
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-copper/70" />
                      <input
                        type="text"
                        required
                        minLength={2}
                        maxLength={50}
                        value={guestName}
                        /* Strip out numbers & special characters on input */
                        onChange={(e) =>
                          setGuestName(
                            e.target.value.replace(/[^a-zA-Z\s'-]/g, ""),
                          )
                        }
                        className="w-full bg-cast-iron border border-bone/20 focus:border-copper rounded-sm py-2.5 pl-9 pr-3 text-sm text-bone font-sans outline-none transition-colors"
                        placeholder="First & Last Name"
                      />
                    </div>
                    <p className="text-[10px] text-bone/40 mt-1">
                      First and last name required
                    </p>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-[11px] text-bone/60 mb-1">
                      PHONE (SMS CONFIRMATION){" "}
                      <span className="text-copper">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-copper/70" />
                      <input
                        type="tel"
                        required
                        minLength={10}
                        maxLength={15}
                        /* Accepts numbers, spaces, parens, hyphens, and + */
                        pattern="[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}"
                        value={phone}
                        onChange={(e) =>
                          setPhone(
                            e.target.value.replace(/[^\d\+\(\)\-\s]/g, ""),
                          )
                        }
                        className="w-full bg-cast-iron border border-bone/20 focus:border-copper rounded-sm py-2.5 pl-9 pr-3 text-sm text-bone font-sans outline-none transition-colors"
                        placeholder="(212) 555-0000"
                      />
                    </div>
                    <p className="text-[10px] text-bone/40 mt-1">
                      10-digit mobile number
                    </p>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-[11px] text-bone/60 mb-1">
                      EMAIL <span className="text-copper">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-copper/70" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value.trim())}
                        className="w-full bg-cast-iron border border-bone/20 focus:border-copper rounded-sm py-2.5 pl-9 pr-3 text-sm text-bone font-sans outline-none transition-colors"
                        placeholder="you@example.com"
                      />
                    </div>
                    <p className="text-[10px] text-bone/40 mt-1">
                      Where to send the reservation code
                    </p>
                  </div>
                </div>

                {/* Dietary Notes */}
                <div>
                  <label className="block text-[11px] text-bone/60 mb-1">
                    DIETARY NOTES OR OCCASION{" "}
                    <span className="text-bone/40">(OPTIONAL)</span>
                  </label>
                  <input
                    type="text"
                    maxLength={150}
                    value={dietaryNotes}
                    onChange={(e) => setDietaryNotes(e.target.value)}
                    className="w-full bg-cast-iron border border-bone/20 focus:border-copper rounded-sm py-2.5 px-3 text-sm text-bone font-sans outline-none transition-colors"
                    placeholder="e.g. Gluten-free, dairy-free, anniversary celebration..."
                  />
                  <div className="flex justify-between text-[10px] text-bone/40 mt-1">
                    <span>Allergies, special accommodations, or events</span>
                    <span>{dietaryNotes.length}/150</span>
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-4 border-t border-bone/15 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-bone/60">
                  <span>
                    NO CANCELLATION FEE • PRECISE 84°C SIMMER GUARANTEED
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3.5 bg-copper text-cast-iron font-sans font-semibold text-xs tracking-widest uppercase rounded-sm hover:bg-bone transition-all shadow-xl flex items-center justify-center space-x-2"
                >
                  <span>CONFIRM GREENE ST SEATING</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          ) : (
            /* Confirmed Ticket Screen */
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-8 sm:p-10 space-y-8 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-copper/20 border border-copper text-copper flex items-center justify-center mx-auto shadow-lg">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <span className="text-xs text-copper tracking-widest uppercase">
                  CONFIRMATION REFERENCE: {bookingReference}
                </span>
                <h4 className="font-serif text-3xl text-bone mt-2 font-light">
                  We look forward to welcoming you, {guestName}.
                </h4>
                <p className="font-sans text-sm text-bone/70 mt-2 max-w-md mx-auto">
                  Your table is reserved at 482 Greene Street, SoHo, New York. A
                  confirmation SMS has been dispatched to {phone}.
                </p>
              </div>

              {/* Ticket Card */}
              <div className="bg-cast-iron/80 border border-copper/40 rounded-sm p-6 max-w-lg mx-auto text-left space-y-4 shadow-xl">
                <div className="flex items-center justify-between border-b border-bone/15 pb-3">
                  <span className="text-xs text-bone/60">SEATING AREA</span>
                  <span className="font-serif text-base text-bone font-medium">
                    {seatingArea === "bar"
                      ? "The Broth Bar (Chef-Facing)"
                      : "Main Dining Room"}
                  </span>
                </div>

                <div className="flex items-center justify-between border-b border-bone/15 pb-3">
                  <span className="text-xs text-bone/60">DATE & TIME</span>
                  <span className="text-sm text-copper">
                    {selectedDate} • {timeSlot}
                  </span>
                </div>

                <div className="flex items-center justify-between border-b border-bone/15 pb-3">
                  <span className="text-xs text-bone/60">PARTY SIZE</span>
                  <span className="text-sm text-bone">
                    {guests} {guests === 1 ? "Guest" : "Guests"}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-bone/60">DIETARY NOTES</span>
                  <span className="font-sans text-xs text-bone/80">
                    {dietaryNotes || "None"}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <button
                  onClick={handleReset}
                  className="w-full sm:w-auto px-6 py-3 bg-copper text-cast-iron font-sans font-semibold text-xs tracking-wider uppercase rounded-sm hover:bg-bone transition-colors"
                >
                  Return to The Soup
                </button>
                <button
                  onClick={() => {
                    alert(
                      `Calendar entry created for ${selectedDate} at ${timeSlot} (${bookingReference})`,
                    );
                  }}
                  className="w-full sm:w-auto px-6 py-3 border border-bone/30 text-bone text-xs tracking-wider uppercase rounded-sm hover:border-copper hover:text-copper transition-colors"
                >
                  Add to Calendar
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
