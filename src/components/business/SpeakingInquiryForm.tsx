"use client";

import React, { useState } from "react";

interface SpeakingInquiryFormProps {
  heading: string;
  subtitle: string;
  formats: string[];
  confirmationMessage: string;
}

export default function SpeakingInquiryForm({
  heading,
  subtitle,
  formats,
  confirmationMessage,
}: SpeakingInquiryFormProps) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    e.currentTarget.reset();
  };

  return (
    <div className="bg-ivory py-20 lg:py-28">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <h2 className="text-2xl sm:text-4xl font-medium text-ink mb-2">
          {heading}
        </h2>
        <p className="text-base text-slateMuted mb-8 leading-relaxed">
          {subtitle}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                Your Name *
              </label>
              <input
                type="text"
                required
                placeholder="Full name"
                className="w-full px-4 py-3 rounded-[6px] border border-hairline bg-white text-sm focus:outline-none focus:border-slateRoyal"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                Organization / Institution *
              </label>
              <input
                type="text"
                required
                placeholder="Company or forum name"
                className="w-full px-4 py-3 rounded-[6px] border border-hairline bg-white text-sm focus:outline-none focus:border-slateRoyal"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                Work Email *
              </label>
              <input
                type="email"
                required
                placeholder="you@organization.com"
                className="w-full px-4 py-3 rounded-[6px] border border-hairline bg-white text-sm focus:outline-none focus:border-slateRoyal"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                Phone / WhatsApp *
              </label>
              <input
                type="tel"
                required
                placeholder="+91 98XXXXXXXX"
                className="w-full px-4 py-3 rounded-[6px] border border-hairline bg-white text-sm focus:outline-none focus:border-slateRoyal"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                Engagement Format
              </label>
              <select className="w-full px-4 py-3 rounded-[6px] border border-hairline bg-white text-sm focus:outline-none focus:border-slateRoyal">
                {formats.map((format) => (
                  <option key={format} value={format}>
                    {format}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                Tentative Date &amp; City
              </label>
              <input
                type="text"
                placeholder="e.g., February 2027 · New Delhi / Mumbai"
                className="w-full px-4 py-3 rounded-[6px] border border-hairline bg-white text-sm focus:outline-none focus:border-slateRoyal"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-ink mb-1.5">
              Event Context &amp; Audience Size *
            </label>
            <textarea
              rows={4}
              required
              placeholder="Share a brief overview of your audience and objectives..."
              className="w-full px-4 py-3 rounded-[6px] border border-hairline bg-white text-sm focus:outline-none focus:border-slateRoyal"
            />
          </div>

          <button
            type="submit"
            className="px-6 py-3.5 rounded-[6px] bg-slateRoyal hover:bg-slateRoyalDark text-white text-sm sm:text-base font-medium transition cursor-pointer"
          >
            Send Inquiry
          </button>

          {submitted && (
            <div className="pt-2 text-sm font-medium text-slateRoyal">
              {confirmationMessage}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
