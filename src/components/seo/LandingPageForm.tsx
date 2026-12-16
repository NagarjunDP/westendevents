"use client";

import React, { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

interface LandingPageFormProps {
  targetKeyword: string;
  location: string;
  serviceCategory: string;
}

export function LandingPageForm({ targetKeyword, location, serviceCategory }: LandingPageFormProps) {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    eventType: serviceCategory,
    date: "",
    guestCount: "",
    venue: ""
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    // WhatsApp prefilled link fallback
    const message = `Hello Westend Events! I'm interested in ${targetKeyword} in ${location}. My Name: ${formData.name}, Phone: ${formData.phone}, Date: ${formData.date || "TBD"}, Guests: ${formData.guestCount || "TBD"}, Venue: ${formData.venue || "TBD"}.`;
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/919923590038?text=${encoded}`, "_blank");
  };

  return (
    <div>
      {formSubmitted ? (
        <div className="p-6 rounded-2xl bg-[#140E0A] border border-[var(--color-brand-gold)]/40 text-center space-y-3">
          <CheckCircle2 className="w-10 h-10 text-[var(--color-brand-gold)] mx-auto" />
          <h4 className="font-serif text-base font-bold text-white">Inquiry Received</h4>
          <p className="text-xs text-gray-300">
            We have opened WhatsApp with your details. Our lead director will connect shortly.
          </p>
          <button
            onClick={() => setFormSubmitted(false)}
            className="text-xs text-[var(--color-brand-gold)] underline hover:text-white"
          >
            Send another request
          </button>
        </div>
      ) : (
        <form onSubmit={handleFormSubmit} className="space-y-3.5">
          <div>
            <label className="block text-[11px] font-mono text-gray-300 uppercase tracking-wider mb-1">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Rahul Sharma"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#090604] border border-[#2B2117] text-white text-xs placeholder:text-gray-600 focus:outline-none focus:border-[var(--color-brand-gold)] transition-colors"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-mono text-gray-300 uppercase tracking-wider mb-1">
                Phone / WhatsApp *
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91 98765 43210"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#090604] border border-[#2B2117] text-white text-xs placeholder:text-gray-600 focus:outline-none focus:border-[var(--color-brand-gold)] transition-colors"
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono text-gray-300 uppercase tracking-wider mb-1">
                Estimated Date
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#090604] border border-[#2B2117] text-white text-xs focus:outline-none focus:border-[var(--color-brand-gold)] transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-mono text-gray-300 uppercase tracking-wider mb-1">
                Guest Count
              </label>
              <input
                type="text"
                value={formData.guestCount}
                onChange={(e) => setFormData({ ...formData, guestCount: e.target.value })}
                placeholder="e.g. 150 - 250"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#090604] border border-[#2B2117] text-white text-xs placeholder:text-gray-600 focus:outline-none focus:border-[var(--color-brand-gold)] transition-colors"
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono text-gray-300 uppercase tracking-wider mb-1">
                Preferred Venue
              </label>
              <input
                type="text"
                value={formData.venue}
                onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                placeholder="Resort or Need Advice"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#090604] border border-[#2B2117] text-white text-xs placeholder:text-gray-600 focus:outline-none focus:border-[var(--color-brand-gold)] transition-colors"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[var(--color-brand-gold)] via-[#E0C068] to-[var(--color-brand-gold)] text-[#0E0A07] font-bold text-xs uppercase tracking-widest hover:brightness-110 transition-all duration-300 shadow-lg mt-2 flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" />
            Check Availability &amp; Get Pricing
          </button>
        </form>
      )}
    </div>
  );
}
