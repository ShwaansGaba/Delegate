"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { PublicFooter } from "@/components/layout/PublicFooter";

export default function LandingPage() {
  useEffect(() => {
    document.title = "Delegato: run your MUN in one link";
  }, []);

  return (
    <div className="min-h-screen bg-[#1560BD] text-white font-body flex flex-col">
      <PublicNavbar />

      {/* ========================================================
          HERO SECTION (TWO PRIMARY PATHS: FOR DELEGATES / FOR ORGANIZERS)
      ======================================================== */}
      <section className="flex-1 bg-[#1560BD] text-white pt-12 sm:pt-20 pb-16 sm:pb-24 flex items-center">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          <div className="flex-1 max-w-2xl text-center lg:text-left">
            <h1 className="font-heading font-extrabold text-4xl sm:text-6xl lg:text-[72px] tracking-[-0.03em] text-white leading-[1.05]">
              Run your MUN{" "}
              <span className="text-[#FFD23F] block sm:inline">in one link.</span>
            </h1>

            <p className="font-heading font-bold text-xl sm:text-[26px] text-white mt-6 leading-snug">
              Registration, payments, and allotment without spreadsheets. Free to start.
            </p>

            <p className="text-base sm:text-lg text-blue-100 mt-4 leading-relaxed max-w-xl mx-auto lg:mx-0">
              One link for delegate intake, UPI verification, and ranked seat allotment.
            </p>

            {/* Primary Dual CTAs: For Delegates & For Organizers */}
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-4">
              <Link
                href="/for-delegates"
                className="bg-[#FFD23F] hover:bg-yellow-400 text-[#0B1B33] font-heading font-extrabold text-lg px-8 py-4 rounded-xl text-center transition-colors"
              >
                For Delegates
              </Link>

              <Link
                href="/for-organizers"
                className="bg-[#0F4C96] border-2 border-white/80 text-white hover:bg-white hover:text-[#0B1B33] font-heading font-extrabold text-lg px-8 py-4 rounded-xl text-center transition-colors"
              >
                For Organizers
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-base font-semibold text-blue-100">
              <Link href="/conferences" className="hover:text-[#FFD23F] underline">
                Browse live MUNs
              </Link>
              <Link href="/status" className="hover:text-[#FFD23F] underline">
                Check registration status
              </Link>
            </div>
          </div>

          {/* Crisp Flat Phone Screen Mockup */}
          <div className="flex-none select-none">
            <div className="w-[280px] sm:w-[306px] rounded-[44px] bg-[#0B1B33] p-3 border-[3px] border-[#081528]">
              {/* Top Speaker Notch */}
              <div className="w-24 h-5 bg-[#060F1D] rounded-full mx-auto mb-2.5 flex items-center justify-between px-3">
                <div className="w-10 h-1.5 rounded-full bg-[#182947]" />
                <div className="w-2 h-2 rounded-full bg-[#1560BD]" />
              </div>

              {/* Inner Screen */}
              <div className="w-full rounded-[34px] bg-[#0F4C96] border border-[#1E6CD1] p-5 flex flex-col justify-between text-white min-h-[480px] sm:min-h-[504px]">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/20">
                    <span className="font-heading font-extrabold text-base text-white tracking-tight">
                      DELHI MUN
                    </span>
                    <span className="bg-[#FFD23F] text-[#0B1B33] font-heading font-extrabold text-base px-2.5 py-0.5 rounded-md">
                      ALLOTTED
                    </span>
                  </div>

                  <div className="font-heading font-extrabold text-3xl leading-tight mt-4 mb-4 text-white">
                    You are in.
                  </div>

                  {/* Official Allotment Placard Card */}
                  <div className="bg-white text-[#0B1B33] rounded-2xl text-center py-5 px-4 border-2 border-[#0B1B33]">
                    <div className="inline-block bg-[#E0EDFC] text-[#1560BD] font-heading font-extrabold text-base px-3 py-1 rounded-md">
                      UNSC
                    </div>

                    <div className="font-heading font-extrabold text-4xl sm:text-5xl text-[#0B1B33] my-3 tracking-tight">
                      INDIA
                    </div>

                    <div className="border-t-2 border-[#0B1B33] pt-3 mt-3">
                      <div className="text-lg font-heading font-extrabold text-[#0B1B33]">
                        Aarav Mehta
                      </div>
                      <div className="text-base text-neutral-700 font-medium mt-0.5">
                        Delhi Public School
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Action Area inside Phone */}
                <div className="space-y-2.5 mt-6">
                  <div className="bg-[#FFD23F] text-[#0B1B33] font-heading font-extrabold text-base text-center py-3.5 px-4 rounded-xl">
                    Background guide →
                  </div>
                  <div className="text-center text-base text-blue-100 font-medium">
                    Placard ID: #DEL8492
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
