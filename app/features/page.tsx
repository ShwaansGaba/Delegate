"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/lib/AppContext";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { FeaturesShowcase } from "@/components/landing/FeaturesShowcase";

export default function FeaturesPage() {
  const router = useRouter();
  const { user } = useApp();

  useEffect(() => {
    document.title = "Features | Delegato";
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

      <FeaturesShowcase bottomTransitionColor="#FFD23F" />

      {/* Closing CTA Band */}
      <section className="bg-[#FFD23F] text-[#0B1B33] py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#0B1B33]">
              Ready to run your MUN in one link?
            </h2>
            <p className="text-lg font-medium text-[#0B1B33] mt-2">
              Free to start. Launch your conference or explore open events today.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <button
              type="button"
              onClick={handleCreateConferenceClick}
              className="bg-[#0B1B33] hover:bg-black text-white font-heading font-extrabold text-lg px-7 py-3.5 rounded-xl cursor-pointer text-center"
            >
              For Organizers
            </button>
            <Link
              href="/conferences"
              className="bg-white hover:bg-neutral-100 text-[#0B1B33] font-heading font-extrabold text-lg px-7 py-3.5 rounded-xl text-center border border-[#0B1B33]/15"
            >
              Browse Events
            </Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
