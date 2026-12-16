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
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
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

      {/* Why Delegato is Easier for Delegates (Editorial Numbered List, No Cards) */}
      <section className="bg-white text-[#0B1B33] py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <ScrollPop>
            <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-[#0B1B33] tracking-tight">
              No more outdated Google Sheets matrices
            </h2>
          </ScrollPop>

          <div className="mt-12 sm:mt-16 space-y-12 sm:space-y-16">
            <ScrollPop delayMs={60}>
              <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-8">
                <div className="font-heading font-extrabold text-5xl sm:text-6xl text-[#1560BD] shrink-0 leading-none">
                  1
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#0B1B33]">
                    Live portfolio availability
                  </h3>
                  <p className="text-base sm:text-lg text-neutral-700 mt-2 leading-relaxed">
                    See which countries and portfolios are open while you fill the form. No guessing from unedited spreadsheets.
                  </p>
                </div>
              </div>
            </ScrollPop>

            <ScrollPop delayMs={120}>
              <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-8">
                <div className="font-heading font-extrabold text-5xl sm:text-6xl text-[#1560BD] shrink-0 leading-none">
                  2
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#0B1B33]">
                    Two-minute mobile form
                  </h3>
                  <p className="text-base sm:text-lg text-neutral-700 mt-2 leading-relaxed">
                    Pick your school from autofill, rank 3 committees and 3 portfolios each, and submit on your phone.
                  </p>
                </div>
              </div>
            </ScrollPop>

            <ScrollPop delayMs={180}>
              <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-8">
                <div className="font-heading font-extrabold text-5xl sm:text-6xl text-[#1560BD] shrink-0 leading-none">
                  3
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#0B1B33]">
                    Instant placard status
                  </h3>
                  <p className="text-base sm:text-lg text-neutral-700 mt-2 leading-relaxed">
                    Use your registration ID anytime to check payment approval and view your allotted committee and background guide.
                  </p>
                </div>
              </div>
            </ScrollPop>
          </div>
        </div>
      </section>

      {/* Delegate Resources: Thin Rules List, No Cards */}
      <section className="bg-[#1560BD] text-white py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <ScrollPop>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white">
              Before Day 1
            </h2>
          </ScrollPop>

          <div className="mt-10">
            <Link
              href="/conferences"
              className="block py-7 border-t border-white/20 group"
            >
              <div className="font-heading font-extrabold text-2xl text-[#FFD23F] group-hover:underline">
                Browse other events →
              </div>
              <p className="text-base sm:text-lg text-blue-100 mt-1.5">
                Filter upcoming MUNs by city, dates, delegate fee, and live available seats.
              </p>
            </Link>

            <Link
              href="/research"
              className="block py-7 border-t border-white/20 group"
            >
              <div className="font-heading font-extrabold text-2xl text-[#FFD23F] group-hover:underline">
                MUN Research →
              </div>
              <p className="text-base sm:text-lg text-blue-100 mt-1.5">
                Primary UN treaties, ICJ cases, SIPRI data, and Indian parliamentary briefs by committee.
              </p>
            </Link>

            <Link
              href="/blog"
              className="block py-7 border-t border-b border-white/20 group"
            >
              <div className="font-heading font-extrabold text-2xl text-[#FFD23F] group-hover:underline">
                Delegato Weekly Blog →
              </div>
              <p className="text-base sm:text-lg text-blue-100 mt-1.5">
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
