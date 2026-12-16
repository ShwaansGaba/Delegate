"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useApp } from "@/lib/AppContext";
import { AuthScreen } from "@/components/auth/AuthScreen";
import { AccountMenu } from "@/components/auth/AccountMenu";
import { DelegatoIcon, DelegatoWordmark, DelegatoHorizontalLogo } from "@/components/ui/DelegatoBrand";
import { Menu, X, Plus } from "lucide-react";

export default function OrganizerLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAuthLoaded, isLoaded, event, myConferences, selectConference, createNewConference, theme } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentPath = pathname || (typeof window !== "undefined" ? window.location.pathname : "");
  const isSetup = currentPath.includes("/organizer/setup");
  const isConferencesHub = currentPath.includes("/organizer/conferences");

  const isConferenceCreated = Boolean(
    event.id &&
    event.id !== "new-conference" &&
    event.name &&
    event.name.trim().toLowerCase() !== "new mun conference" &&
    event.status === "published"
  );

  // Only the multi-conference hub OR a brand-new draft conference is standalone
  const isStandalone = isConferencesHub || (isSetup && !isConferenceCreated);

  React.useEffect(() => {
    const pageName =
      pathname === "/organizer"
        ? "Dashboard"
        : pathname === "/organizer/conferences"
        ? "My Conferences"
        : pathname === "/organizer/setup"
        ? isConferenceCreated ? "Conference" : "Conference Setup"
        : pathname === "/organizer/account"
        ? "Account & Branding"
        : pathname.split("/").pop() || "Organizer";
    const capitalized = pageName.charAt(0).toUpperCase() + pageName.slice(1);
    document.title = `${capitalized} - ${event.name || "Delegato"} | Delegato`;
  }, [pathname, event.name, isConferenceCreated]);

  const navLinks = [
    { name: "Dashboard", href: "/organizer" },
    { name: "Registrations", href: "/organizer/registrations" },
    { name: "Allotment", href: "/organizer/allotment" },
    { name: isConferenceCreated ? "Conference" : "Setup", href: "/organizer/setup?step=basics" },
    { name: "Account", href: "/organizer/account" },
  ];

  const isLinkActive = (href: string) => {
    const cleanHref = href.split("?")[0];
    if (cleanHref === "/organizer") {
      return pathname === "/organizer" || pathname === "/Delegate/organizer";
    }
    return pathname.includes(cleanHref);
  };

  // 1. Loading state while authentication credentials are verified or organizer data is being loaded
  if (!isAuthLoaded || (user && !isLoaded)) {
    return (
      <div className="min-h-screen bg-[#1560BD] flex items-center justify-center text-white">
        <div className="flex flex-col items-center gap-4">
          <DelegatoHorizontalLogo className="h-12 sm:h-16 w-auto animate-pulse" />
          <div className="text-xl font-heading font-extrabold text-blue-100">
            Loading Delegato...
          </div>
        </div>
      </div>
    );
  }

  // 2. Strict Authentication Guard:
  // If not authenticated, immediately show the login screen.
  // NEVER render organizer pages, setup wizards, or conference data to unauthenticated visitors!
  if (!user) {
    return <AuthScreen />;
  }

  // If on My Conferences hub OR during Setup: NO SIDEBAR IS SHOWN
  if (isStandalone) {
    return (
      <div
        className="min-h-screen theme-bg-primary flex flex-col text-white transition-colors duration-300"
        data-bg-effect={theme.backgroundEffect}
        data-card-style={theme.cardStyle || "solid"}
      >
        <header className="theme-bg-sidebar border-b border-white/10 px-3 sm:px-6 py-2.5 sm:py-3.5 sticky top-0 z-40 transition-colors duration-300">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              {isSetup && (
                <Link
                  href="/organizer/conferences"
                  className="text-xs sm:text-sm font-heading font-extrabold text-yellow-300 hover:text-yellow-200 uppercase tracking-wider py-1.5 px-2.5 sm:px-3 rounded-xl border border-yellow-300/40 hover:border-yellow-300/80 transition-colors flex items-center gap-1.5 shrink-0"
                  title="Return to My Conferences"
                >
                  <span>← Back</span>
                </Link>
              )}
              <Link href="/organizer/conferences" className="flex items-center gap-2.5 hover:opacity-90 transition-opacity shrink-0">
                <DelegatoHorizontalLogo className="h-7 sm:h-9 w-auto" />
              </Link>
            </div>

            {/* Post-Login Top Tabs */}
            <nav className="hidden lg:flex items-center gap-5 text-sm font-bold text-blue-100">
              <Link
                href="/organizer/conferences"
                className={`hover:text-[#FFD23F] transition-colors ${
                  isConferencesHub ? "text-[#FFD23F]" : ""
                }`}
              >
                My Conferences
              </Link>
              <Link href="/features" className="hover:text-[#FFD23F] transition-colors">
                Features
              </Link>
              <Link href="/conferences" className="hover:text-[#FFD23F] transition-colors">
                Browse Events
              </Link>
              <Link href="/research" className="hover:text-[#FFD23F] transition-colors">
                Research
              </Link>
              <Link href="/blog" className="hover:text-[#FFD23F] transition-colors">
                Blog
              </Link>
              <Link href="/contact" className="hover:text-[#FFD23F] transition-colors">
                Contact Us
              </Link>
            </nav>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <AccountMenu />
            </div>
          </div>

          {/* Mobile Post-Login Quick Scroll Tabs */}
          <nav className="lg:hidden flex items-center gap-4 overflow-x-auto pt-2.5 mt-2 border-t border-white/10 text-xs font-bold text-blue-100 whitespace-nowrap pb-0.5">
            <Link
              href="/organizer/conferences"
              className={isConferencesHub ? "text-[#FFD23F]" : "hover:text-white"}
            >
              My Conferences
            </Link>
            <Link href="/features" className="hover:text-white">
              Features
            </Link>
            <Link href="/conferences" className="hover:text-white">
              Browse Events
            </Link>
            <Link href="/research" className="hover:text-white">
              Research
            </Link>
            <Link href="/blog" className="hover:text-white">
              Blog
            </Link>
            <Link href="/contact" className="hover:text-white">
              Contact Us
            </Link>
          </nav>
        </header>

        <main className="flex-1 p-3 sm:p-6 lg:p-8 max-w-5xl w-full mx-auto page-transition">
          {children}
        </main>
      </div>
    );
  }

  // Inside an entered conference workspace: SIDEBAR APPEARS
  return (
    <div
      className="min-h-screen theme-bg-primary flex flex-col lg:flex-row text-white transition-colors duration-300"
      data-bg-effect={theme.backgroundEffect}
      data-card-style={theme.cardStyle || "solid"}
    >
      {/* Mobile & Tablet Top Bar */}
      <div className="lg:hidden theme-bg-sidebar p-4 flex items-center justify-between border-b border-white/10 sticky top-0 z-40 transition-colors duration-300">
        <div className="flex items-center gap-2.5 truncate mr-2">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white p-1 cursor-pointer shrink-0"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          <Link href="/organizer/conferences" className="shrink-0 flex items-center mr-1">
            <DelegatoHorizontalLogo className="h-6 sm:h-7 w-auto" />
          </Link>
          <div className="truncate">
            <div className="text-base sm:text-lg font-heading font-extrabold text-white truncate leading-tight">
              {event.name || "Conference Workspace"}
            </div>
            <Link
              href="/organizer/conferences"
              className="text-[11px] text-yellow-300 uppercase tracking-wider font-bold hover:underline"
            >
              ← My Conferences
            </Link>
          </div>
        </div>

        {/* Account Menu Button in top right of mobile header */}
        <div className="shrink-0 flex items-center">
          <AccountMenu />
        </div>
      </div>

      {/* Mobile & Tablet Dropdown Nav */}
      {mobileMenuOpen && (
        <div className="lg:hidden theme-bg-sidebar p-4 space-y-2 border-b border-white/20 animate-slideDown">
          <Link
            href="/organizer/conferences"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-4 py-2 text-sm text-yellow-300 font-bold uppercase tracking-wider border-b border-white/10 mb-2"
          >
            ← Back to all conferences
          </Link>

          {navLinks.map((link) => {
            const active = isLinkActive(link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-5 py-3 rounded-2xl text-lg font-heading font-extrabold transition-colors ${
                  active ? "bg-white text-[#0B1B33]" : "text-white hover:bg-white/10"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>
      )}

      {/* Desktop Darker Blue Sidebar (#0F4C96) with Active Conference Name on Top */}
      <aside className="hidden lg:flex flex-col w-64 lg:w-72 theme-bg-sidebar p-6 lg:p-8 flex-shrink-0 min-h-screen transition-colors duration-300">
        {/* Delegato Platform Brand */}
        <Link
          href="/organizer/conferences"
          className="flex items-center justify-between pb-5 mb-5 border-b border-white/10 hover:opacity-90 transition-opacity"
        >
          <DelegatoHorizontalLogo className="h-8 lg:h-9 w-auto" />
          <span className="text-[10px] text-blue-200 font-bold uppercase tracking-wider bg-white/10 px-2 py-0.5 rounded-md">
            Suite
          </span>
        </Link>

        {/* Back to My Conferences Button */}
        <Link
          href="/organizer/conferences"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-yellow-300 hover:text-yellow-200 uppercase tracking-wider mb-4 transition-colors"
        >
          ← My Conferences
        </Link>

        {/* Active Conference Name Prominently Displayed on Top */}
        <div className="mb-6 pb-4 border-b border-white/10">
          <Link href="/organizer" className="block">
            <h2 className="text-2xl font-heading font-extrabold text-white leading-tight break-words">
              {event.name || "Conference"}
            </h2>
          </Link>
          {event.status === "published" && (
            <div className="mt-2 flex items-center gap-2">
              <span className="text-[11px] font-extrabold uppercase px-2.5 py-0.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                Published
              </span>
            </div>
          )}
        </div>

        {/* Navigation Items styled as white active pills */}
        <nav className="space-y-2.5 flex-1">
          {navLinks.map((link) => {
            const active = isLinkActive(link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`block px-5 py-3.5 rounded-2xl text-lg font-heading font-extrabold transition-all duration-200 hover:translate-x-1.5 active:scale-95 select-none ${
                  active
                    ? "bg-white text-[#0B1B33]"
                    : "text-white hover:bg-white/10 active:bg-white/20"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Sidebar Footer: Public Registration Link ONLY IF PUBLISHED */}
        <div className="pt-6 border-t border-white/10 space-y-3">
          {event.status === "published" ? (
            <Link
              href={`/c/?id=${event.slug || event.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-sm text-yellow-300 hover:underline font-bold"
            >
              ↗ Open public registration portal
            </Link>
          ) : (
            <div className="text-xs text-yellow-200/90 font-bold bg-yellow-500/15 p-2.5 rounded-xl border border-yellow-500/25">
              Registration link locked until published
            </div>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-6 lg:p-10 max-w-7xl w-full mx-auto overflow-y-auto page-transition relative">
        {/* Desktop Top-Right Overlay Account Button */}
        <div className="hidden lg:flex justify-end mb-4">
          <AccountMenu />
        </div>

        {children}
      </main>
    </div>
  );
}
