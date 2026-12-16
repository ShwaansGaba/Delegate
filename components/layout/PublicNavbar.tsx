"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useApp } from "@/lib/AppContext";
import { getAssetUrl } from "@/lib/registrationLinks";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Features", href: "/features" },
  { label: "For Delegates", href: "/for-delegates" },
  { label: "For Organizers", href: "/for-organizers" },
  { label: "Research", href: "/research" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

export function PublicNavbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleHostClick = () => {
    setMobileOpen(false);
    if (user) {
      router.push("/organizer/conferences");
    } else {
      router.push("/login?mode=signup");
    }
  };

  const isActive = (href: string) =>
    pathname === href || pathname === `/Delegate${href}`;

  return (
    <header className="w-full sticky top-0 z-50 bg-[#1560BD] border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-3">
        {/* Brand Logo */}
        <Link
          href="/"
          className="inline-flex items-center shrink-0"
          aria-label="Delegato Home"
          onClick={() => setMobileOpen(false)}
        >
          <img
            src={getAssetUrl("/branding/delegato-logo-transparent.png")}
            alt="Delegato"
            className="h-9 sm:h-11 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6 text-base font-bold">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`transition-colors whitespace-nowrap ${
                isActive(item.href)
                  ? "text-[#FFD23F]"
                  : "text-white hover:text-[#FFD23F]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Auth + CTA */}
        <div className="hidden lg:flex items-center gap-4 shrink-0">
          {user ? (
            <Link
              href="/organizer/conferences"
              className="text-white hover:text-[#FFD23F] font-bold text-base transition-colors whitespace-nowrap"
            >
              My Conferences
            </Link>
          ) : (
            <Link
              href="/login"
              className="text-white hover:text-[#FFD23F] font-bold text-base transition-colors whitespace-nowrap"
            >
              Log in
            </Link>
          )}

          <button
            type="button"
            onClick={handleHostClick}
            className="bg-[#FFD23F] hover:bg-yellow-400 text-[#0B1B33] font-heading font-extrabold text-base px-5 py-2.5 rounded-lg cursor-pointer whitespace-nowrap"
          >
            Host an MUN
          </button>
        </div>

        {/* Mobile Actions + Menu Toggle */}
        <div className="flex lg:hidden items-center gap-2.5">
          <button
            type="button"
            onClick={handleHostClick}
            className="bg-[#FFD23F] hover:bg-yellow-400 text-[#0B1B33] font-heading font-extrabold text-sm px-3.5 py-2 rounded-lg cursor-pointer whitespace-nowrap"
          >
            Host MUN
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 rounded-lg border border-white/25 text-white hover:bg-white/10 cursor-pointer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0F4C96] border-t border-white/15 px-4 py-4 space-y-2 animate-fadeIn">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`block px-3 py-2.5 rounded-xl text-base font-bold transition-colors ${
                isActive(item.href)
                  ? "bg-white/15 text-[#FFD23F]"
                  : "text-white hover:bg-white/10"
              }`}
            >
              {item.label}
            </Link>
          ))}

          <div className="pt-2 mt-2 border-t border-white/15 flex flex-col gap-2">
            <Link
              href="/conferences"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-base font-bold text-blue-100 hover:bg-white/10"
            >
              Browse Events
            </Link>
            {user ? (
              <Link
                href="/organizer/conferences"
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded-xl text-base font-bold bg-[#FFD23F] text-[#0B1B33] text-center"
              >
                My Conferences
              </Link>
            ) : (
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded-xl text-base font-bold border border-white/40 text-white text-center"
              >
                Log in
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
