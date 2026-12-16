"use client";

import React from "react";
import Link from "next/link";
import { useApp } from "@/lib/AppContext";

export function PublicFooter() {
  const { user } = useApp();

  return (
    <footer className="bg-[#0d4182] text-white py-12 sm:py-16 mt-auto border-t border-white/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 sm:gap-8">
        <div className="text-base font-bold text-white">
          Delegato, for MUN. Made in Delhi.
        </div>

        <nav className="flex items-center gap-x-6 gap-y-3 flex-wrap text-base font-medium text-blue-100">
          <Link href="/features" className="hover:text-white hover:underline">
            Features
          </Link>
          <Link href="/for-delegates" className="hover:text-white hover:underline">
            For Delegates
          </Link>
          <Link href="/for-organizers" className="hover:text-white hover:underline">
            For Organizers
          </Link>
          <Link href="/conferences" className="hover:text-white hover:underline">
            Browse Events
          </Link>
          <Link href="/research" className="hover:text-white hover:underline">
            Research
          </Link>
          <Link href="/blog" className="hover:text-white hover:underline">
            Blog
          </Link>
          <Link href="/contact" className="hover:text-white hover:underline">
            Contact Us
          </Link>
          <Link
            href={user ? "/organizer/conferences" : "/login"}
            className="hover:text-white hover:underline"
          >
            {user ? "My Conferences" : "Log in"}
          </Link>
          <Link href="/terms" className="hover:text-white hover:underline">
            Terms
          </Link>
        </nav>
      </div>
    </footer>
  );
}
