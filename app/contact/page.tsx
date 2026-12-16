"use client";

import React, { useState, useEffect } from "react";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Mail, MapPin, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"Organizer / Secretariat" | "Delegate" | "School Advisor">("Organizer / Secretariat");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = "Contact Us | Delegato";
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#1560BD] text-white font-body flex flex-col">
      <PublicNavbar />

      <section className="bg-[#1560BD] pt-12 sm:pt-16 pb-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-white tracking-tight">
            Contact Delegato
          </h1>
          <p className="text-lg text-blue-100 mt-3 max-w-2xl">
            Questions about setting up your conference, bulk school registrations, or delegate support? Reach out directly.
          </p>
        </div>
      </section>

      <section className="bg-[#F4F8FE] text-[#0B1B33] py-12 sm:py-16 flex-1">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left Info Cards */}
          <div className="lg:col-span-2 space-y-5">
            <div className="bg-white rounded-2xl p-6 border border-[#D0E1F9]">
              <div className="flex items-center gap-3 text-[#1560BD] font-heading font-extrabold text-xl">
                <Mail className="w-5 h-5" />
                <span>Email Support</span>
              </div>
              <a
                href="mailto:support@delegato.app"
                className="block mt-2 text-lg font-bold text-[#0B1B33] hover:text-[#1560BD]"
              >
                support@delegato.app
              </a>
              <p className="text-sm text-neutral-600 mt-1">
                Typical response within 24 hours for active conferences.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-[#D0E1F9]">
              <div className="flex items-center gap-3 text-[#1560BD] font-heading font-extrabold text-xl">
                <MapPin className="w-5 h-5" />
                <span>Based in</span>
              </div>
              <div className="mt-2 text-lg font-bold text-[#0B1B33]">
                New Delhi, India
              </div>
              <p className="text-sm text-neutral-600 mt-1">
                Supporting student MUNs and conferences across India and beyond.
              </p>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-3 bg-white rounded-2xl p-6 sm:p-8 border border-[#D0E1F9]">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="font-heading font-extrabold text-2xl text-[#0B1B33]">
                  Message received
                </h2>
                <p className="text-base text-neutral-600 max-w-md mx-auto">
                  Thank you, {name}. You can also email us directly at{" "}
                  <a href="mailto:support@delegato.app" className="text-[#1560BD] font-bold underline">
                    support@delegato.app
                  </a>{" "}
                  for urgent conference-day help.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setMessage("");
                  }}
                  className="bg-[#1560BD] text-white font-bold px-6 py-3 rounded-xl cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="font-heading font-extrabold text-2xl text-[#0B1B33]">
                  Send us a note
                </h2>

                <div>
                  <label className="block text-sm font-bold text-neutral-700 mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Mehta"
                    className="w-full bg-neutral-100 rounded-xl px-4 py-3 text-base font-medium outline-none focus:ring-2 focus:ring-[#1560BD]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-neutral-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-neutral-100 rounded-xl px-4 py-3 text-base font-medium outline-none focus:ring-2 focus:ring-[#1560BD]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-neutral-700 mb-1">
                    I am a
                  </label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as typeof role)}
                    className="w-full bg-neutral-100 rounded-xl px-4 py-3 text-base font-medium outline-none focus:ring-2 focus:ring-[#1560BD]"
                  >
                    <option value="Organizer / Secretariat">Organizer / Secretariat</option>
                    <option value="Delegate">Delegate</option>
                    <option value="School Advisor">School Advisor</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-neutral-700 mb-1">
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your conference or question..."
                    className="w-full bg-neutral-100 rounded-xl px-4 py-3 text-base font-medium outline-none focus:ring-2 focus:ring-[#1560BD]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#1560BD] hover:bg-[#0F4C96] text-white font-heading font-extrabold text-lg py-3.5 rounded-xl cursor-pointer transition-colors"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
