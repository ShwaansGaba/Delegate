"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { ScrollPop } from "@/components/ui/ScrollPop";

export default function ForDelegatesPage() {
  useEffect(() => {
    document.title = "For Delegates | Delegato";
  }, []);

  return (
    <div className="min-h-screen bg-[#1560BD] text-white font-body flex flex-col">
      <PublicNavbar />

      {/* Delegate Hero */}
      <section className="bg-[#1560BD] text-white pt-14 sm:pt-20 pb-16 sm:pb-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h1 className="font-heading font-extrabold text-4xl sm:text-6xl tracking-tight leading-tight">
            Register for MUNs{" "}
            <span className="text-[#FFD23F] block sm:inline">without checking messy matrices.</span>
          </h1>
          <p className="text-lg sm:text-xl text-blue-100 mt-5 max-w-2xl leading-relaxed">
            Pick your committees with live portfolio availability, upload your fee proof once, and track your official placard straight from your phone.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link
              href="/conferences"
              className="bg-[#FFD23F] hover:bg-yellow-400 text-[#0B1B33] font-heading font-extrabold text-lg px-8 py-4 rounded-xl text-center"
            >
              Browse Live Events
            </Link>
            <Link
              href="/status"
              className="bg-[#0F4C96] border-2 border-white/75 text-white hover:bg-white hover:text-[#0B1B33] font-heading font-bold text-lg px-7 py-4 rounded-xl text-center transition-colors"
            >
              Check Registration Status
            </Link>
          </div>
        </div>
      </section>

      {/* Why Delegato is Easier for Delegates */}
      <section className="bg-white text-[#0B1B33] py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <ScrollPop>
            <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-[#0B1B33] tracking-tight">
              No more outdated Google Sheets matrices
            </h2>
          </ScrollPop>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <ScrollPop delayMs={60}>
              <div className="bg-[#EAF1FB] rounded-2xl p-6 sm:p-8 border border-[#C6DCF7] h-full">
                <div className="font-heading font-extrabold text-3xl text-[#1560BD]">01</div>
                <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-[#0B1B33] mt-3">
                  Live Portfolio Availability
                </h3>
                <p className="text-base text-neutral-700 mt-3 leading-relaxed">
                  See which countries and portfolios are actually open while you fill the form. No guessing from unedited spreadsheets.
                </p>
              </div>
            </ScrollPop>

            <ScrollPop delayMs={120}>
              <div className="bg-[#EAF1FB] rounded-2xl p-6 sm:p-8 border border-[#C6DCF7] h-full">
                <div className="font-heading font-extrabold text-3xl text-[#1560BD]">02</div>
                <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-[#0B1B33] mt-3">
                  Two-Minute Mobile Form
                </h3>
                <p className="text-base text-neutral-700 mt-3 leading-relaxed">
                  Built for phones: pick your school from autofill, rank 3 committees and 3 portfolios each, and submit in one flow.
                </p>
              </div>
            </ScrollPop>

            <ScrollPop delayMs={180}>
              <div className="bg-[#EAF1FB] rounded-2xl p-6 sm:p-8 border border-[#C6DCF7] h-full">
                <div className="font-heading font-extrabold text-3xl text-[#1560BD]">03</div>
                <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-[#0B1B33] mt-3">
                  Instant Placard Status
                </h3>
                <p className="text-base text-neutral-700 mt-3 leading-relaxed">
                  Use your registration ID anytime to verify payment approval and download your committee background guide.
                </p>
              </div>
            </ScrollPop>
          </div>
        </div>
      </section>

      {/* Delegate Resources: Browse, Research, Blog */}
      <section className="bg-[#1560BD] text-white py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <ScrollPop>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white">
              Everything you need before Day 1
            </h2>
          </ScrollPop>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              href="/conferences"
              className="bg-[#0F4C96] border border-white/20 hover:border-[#FFD23F] rounded-2xl p-6 sm:p-7 transition-colors block"
            >
              <h3 className="font-heading font-extrabold text-2xl text-[#FFD23F]">
                Browse Other Events →
              </h3>
              <p className="text-base text-blue-100 mt-2 leading-relaxed">
                Filter upcoming MUNs by city, dates, delegate fee, and live available seats.
              </p>
            </Link>

            <Link
              href="/research"
              className="bg-[#0F4C96] border border-white/20 hover:border-[#FFD23F] rounded-2xl p-6 sm:p-7 transition-colors block"
            >
              <h3 className="font-heading font-extrabold text-2xl text-[#FFD23F]">
                MUN Research Hub →
              </h3>
              <p className="text-base text-blue-100 mt-2 leading-relaxed">
                Genuine UN treaties, ICJ cases, SIPRI data, and Indian parliamentary briefs by committee.
              </p>
            </Link>

            <Link
              href="/blog"
              className="bg-[#0F4C96] border border-white/20 hover:border-[#FFD23F] rounded-2xl p-6 sm:p-7 transition-colors block"
            >
              <h3 className="font-heading font-extrabold text-2xl text-[#FFD23F]">
                Delegato Weekly Blog →
              </h3>
              <p className="text-base text-blue-100 mt-2 leading-relaxed">
                Practical guides on ranking preferences, opening speeches, and committee strategy.
              </p>
            </Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
