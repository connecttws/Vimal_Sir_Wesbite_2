"use client";

import React, { useState } from "react";
import { siteContent } from "@/lib/content";
import { useSite } from "./SiteContext";

function BookingModalDialog({
  initialTopic,
  onClose,
}: {
  initialTopic: string;
  onClose: () => void;
}) {
  const [selectedTopic, setSelectedTopic] = useState(initialTopic);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    e.currentTarget.reset();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-ink/50 flex items-center justify-center p-4 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-[6px] max-w-lg w-full p-6 sm:p-8 relative my-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-5 right-5 text-slateMuted hover:text-ink cursor-pointer"
        >
          ✕
        </button>

        <h3 className="text-2xl font-medium text-ink mb-1.5">
          {siteContent.bookingModal.title}
        </h3>
        <p className="text-sm text-slateMuted mb-6 leading-relaxed">
          {siteContent.bookingModal.subtitle}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-ink mb-1">
              Full Name *
            </label>
            <input
              type="text"
              required
              placeholder="Your full name"
              className="w-full px-3.5 py-2.5 rounded-[6px] border border-hairline bg-white text-sm focus:outline-none focus:border-slateRoyal"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-medium text-ink mb-1">
                Email Address *
              </label>
              <input
                type="email"
                required
                placeholder="you@organization.com"
                className="w-full px-3.5 py-2.5 rounded-[6px] border border-hairline bg-white text-sm focus:outline-none focus:border-slateRoyal"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-ink mb-1">
                Phone / WhatsApp *
              </label>
              <input
                type="tel"
                required
                placeholder="+91 98XXXXXXXX"
                className="w-full px-3.5 py-2.5 rounded-[6px] border border-hairline bg-white text-sm focus:outline-none focus:border-slateRoyal"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-ink mb-1">
              Inquiry Type
            </label>
            <select
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-[6px] border border-hairline bg-white text-sm focus:outline-none focus:border-slateRoyal"
            >
              {siteContent.bookingModal.inquiryTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-ink mb-1">
              Event Date, City &amp; Details *
            </label>
            <textarea
              rows={3}
              required
              placeholder="Tell us about your event date, city, audience size, or book order..."
              className="w-full px-3.5 py-2.5 rounded-[6px] border border-hairline bg-white text-sm focus:outline-none focus:border-slateRoyal"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-[6px] bg-slateRoyal hover:bg-slateRoyalDark text-white text-sm font-medium transition cursor-pointer"
          >
            Submit Request
          </button>

          {submitted && (
            <div className="pt-2 text-xs sm:text-sm font-medium text-slateRoyal leading-relaxed">
              {siteContent.bookingModal.confirmationMessage}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default function BookingModal() {
  const { isBookingOpen, bookingTopic, closeBookingModal } = useSite();

  if (!isBookingOpen) return null;

  return (
    <BookingModalDialog
      key={bookingTopic}
      initialTopic={bookingTopic}
      onClose={closeBookingModal}
    />
  );
}
