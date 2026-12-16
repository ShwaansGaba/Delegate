"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/lib/AppContext";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { FeaturesShowcase } from "@/components/landing/FeaturesShowcase";
import { ScrollPop } from "@/components/ui/ScrollPop";

export default function ForOrganizersPage() {
  const router = useRouter();
  const { user } = useApp();

  useEffect(() => {
    document.title = "For Organizers | Delegato";
  }, []);

  const handleCreateConferenceClick = () => {
    if (user) {
      router.push("/organizer/conferences");
    } else {
      router.push("/login?mode=signup");
    }
  };

  return (
    <div className="min-h-screen bg-[#1560BD] text-white font-body flex flex-col">
      <PublicNavbar />

      {/* Organizer Hero */}
      <section className="bg-[#1560BD] text-white pt-14 sm:pt-20 pb-16 sm:pb-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h1 className="font-heading font-extrabold text-4xl sm:text-6xl tracking-tight leading-tight">
            Built for your Secretariat.{" "}
            <span className="text-[#FFD23F] block sm:inline">Zero spreadsheets.</span>
          </h1>
          <p className="text-lg sm:text-xl text-blue-100 mt-5 max-w-2xl leading-relaxed">
            Launch your conference in minutes, customize your registration link with your school logo, verify UPI payments, and auto-allot delegates.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <button
              type="button"
              onClick={handleCreateConferenceClick}
              className="bg-[#FFD23F] hover:bg-yellow-400 text-[#0B1B33] font-heading font-extrabold text-lg px-8 py-4 rounded-xl cursor-pointer text-center"
            >
              {user ? "Go to My Conferences" : "Create your conference"}
            </button>
            <a
              href="#features"
              className="bg-[#0F4C96] border-2 border-white/75 text-white hover:bg-white hover:text-[#0B1B33] font-heading font-bold text-lg px-7 py-4 rounded-xl text-center transition-colors"
            >
              See organizer features
            </a>
          </div>
        </div>
      </section>

      {/* Full Scrolling Illustrated Features Showcase */}
      <FeaturesShowcase bottomTransitionColor="#FFFFFF" />

      {/* 3 Steps */}
      <section className="bg-white text-[#0B1B33] py-16 sm:py-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <ScrollPop>
            <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-[#0B1B33] tracking-tight">
              How you run your conference
            </h2>
          </ScrollPop>

          <div className="mt-12 sm:mt-20 space-y-12 sm:space-y-20">
            <ScrollPop delayMs={80}>
              <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-10">
                <div className="font-heading font-extrabold text-6xl sm:text-7xl text-[#1560BD] shrink-0 leading-none">
                  1
                </div>
                <div className="max-w-2xl">
                  <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#0B1B33]">
                    Set up your committees
                  </h3>
                  <p className="text-base sm:text-lg text-neutral-700 mt-3 leading-relaxed">
                    Add committees, portfolios, deadlines, and fees. Customize your registration page with your school logo and banner.
                  </p>
                </div>
              </div>
            </ScrollPop>

            <ScrollPop delayMs={140}>
              <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-10">
                <div className="font-heading font-extrabold text-6xl sm:text-7xl text-[#1560BD] shrink-0 leading-none">
                  2
                </div>
                <div className="max-w-2xl">
                  <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#0B1B33]">
                    Share the link with delegates
                  </h3>
                  <p className="text-base sm:text-lg text-neutral-700 mt-3 leading-relaxed">
                    Send it on WhatsApp or list it on Browse Events. Delegates register on mobile and rank three choices.
                  </p>
                </div>
              </div>
            </ScrollPop>

            <ScrollPop delayMs={200}>
              <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-10">
                <div className="font-heading font-extrabold text-6xl sm:text-7xl text-[#1560BD] shrink-0 leading-none">
                  3
                </div>
                <div className="max-w-2xl">
                  <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#0B1B33]">
                    Verify payments and allot seats
                  </h3>
                  <p className="text-base sm:text-lg text-neutral-700 mt-3 leading-relaxed">
                    Verify transaction IDs, run AutoAllotment in one click, and publish placards.
                  </p>
                </div>
              </div>
            </ScrollPop>
          </div>
        </div>
      </section>

      {/* What you avoid */}
      <section className="bg-[#1560BD] text-white py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <ScrollPop>
            <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
              What you avoid
            </h2>
            <p className="text-lg sm:text-xl text-blue-100 mt-4 max-w-2xl">
              Common secretariat headaches, solved.
            </p>
          </ScrollPop>

          <div className="mt-12 max-w-3xl">
            <ScrollPop delayMs={60}>
              <div className="pt-7 pb-7 border-t border-white/20">
                <h3 className="font-heading font-bold text-xl sm:text-2xl text-white">
                  No more lost payment screenshots
                </h3>
                <p className="text-base sm:text-lg text-blue-100 mt-2 leading-relaxed">
                  Transaction IDs and receipts stay attached to each entry. Verify with one click.
                </p>
              </div>
            </ScrollPop>

            <ScrollPop delayMs={100}>
              <div className="pt-7 pb-7 border-t border-white/20">
                <h3 className="font-heading font-bold text-xl sm:text-2xl text-white">
                  No double country claims
                </h3>
                <p className="text-base sm:text-lg text-blue-100 mt-2 leading-relaxed">
                  Live availability prevents two delegates from claiming the same portfolio.
                </p>
              </div>
            </ScrollPop>

            <ScrollPop delayMs={140}>
              <div className="pt-7 pb-7 border-t border-white/20">
                <h3 className="font-heading font-bold text-xl sm:text-2xl text-white">
                  No spreadsheet formulas breaking at midnight
                </h3>
                <p className="text-base sm:text-lg text-blue-100 mt-2 leading-relaxed">
                  Seat counts, intake, and payment status update automatically.
                </p>
              </div>
            </ScrollPop>

            <ScrollPop delayMs={180}>
              <div className="pt-7 pb-7 border-t border-white/20 border-b">
                <h3 className="font-heading font-bold text-xl sm:text-2xl text-white">
                  School delegations handled cleanly
                </h3>
                <p className="text-base sm:text-lg text-blue-100 mt-2 leading-relaxed">
                  Advisors register whole school groups with total count and fee calculated together.
                </p>
              </div>
            </ScrollPop>
          </div>
        </div>
      </section>

      {/* Flat Yellow Closing Band */}
      <section className="bg-[#FFD23F] text-[#0B1B33] py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <ScrollPop>
            <div className="max-w-2xl">
              <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-[#0B1B33] tracking-tight leading-tight">
                Start your conference today
              </h2>
              <p className="text-lg sm:text-xl font-medium text-[#0B1B33] mt-4">
                Free to start. Open your registrations and share your link today.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={handleCreateConferenceClick}
                  className="bg-[#0B1B33] hover:bg-black text-white font-heading font-extrabold text-lg px-8 py-4 rounded-xl cursor-pointer"
                >
                  Create your conference
                </button>
                <Link
                  href="/contact"
                  className="bg-white hover:bg-neutral-100 text-[#0B1B33] font-heading font-bold text-lg px-7 py-4 rounded-xl border border-[#0B1B33]/20"
                >
                  Contact Support
                </Link>
              </div>
            </div>
          </ScrollPop>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
