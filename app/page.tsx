"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/lib/AppContext";
import { ScrollPop } from "@/components/ui/ScrollPop";
import { getAssetUrl } from "@/lib/registrationLinks";

const FEATURES = [
  {
    id: "no-spreadsheets",
    number: "01",
    title: "Kill the midnight spreadsheet chaos",
    description:
      "Stop patching broken Google Forms and scrolling through hundreds of spreadsheet rows at two in the morning. Every delegate registration, fee receipt, and committee choice lands in one clean table that updates seat counts by itself.",
    note: "Zero broken formulas. Zero lost rows.",
    image: "/illustrations/excel-headache.png",
    imageAlt: "Student overwhelmed by messy spreadsheets late at night",
    bgColor: "#E6F0FA",
    reverse: false,
  },
  {
    id: "auto-allotment",
    number: "02",
    title: "Smart AutoAllotment in one click",
    description:
      "Match delegates to their ranked committee and portfolio choices without arguing over who paid first. Preview the full committee matrix before anyone sees it, and adjust individual seats whenever your executive board needs a change.",
    note: "Fair preference matching across every committee.",
    image: "/illustrations/auto-allotment.png",
    imageAlt: "Delegato AutoAllotment board assigning MUN placards",
    bgColor: "#E0EEFB",
    reverse: true,
  },
  {
    id: "secretariat-teamwork",
    number: "03",
    title: "Built for the whole Secretariat",
    description:
      "Delegate Affairs, Finance, and Faculty Advisors stay aligned without forwarding screenshots across five WhatsApp groups. Verify payment reference numbers, manage full school delegations, and publish allotments from one shared place.",
    note: "Made for student teams running conferences together.",
    image: "/illustrations/team-collaboration.png",
    imageAlt: "Indian student organizing team collaborating happily",
    bgColor: "#E0EDFC",
    reverse: false,
  },
  {
    id: "systematic-sorting",
    number: "04",
    title: "Less chasing, systematic sorting",
    description:
      "Delegates stop messaging your team every hour asking whether their form went through. Every registrant gets a personal status page with live payment verification and their official digital placard once you publish.",
    note: "Clear updates for delegates, calm nights for organizers.",
    image: "/illustrations/night-workload.png",
    imageAlt: "Organized secretariat workflow saving late night workload",
    bgColor: "#DEECFD",
    reverse: true,
  },
];

const WAVE_PATHS = [
  {
    fill: "M0,38 C240,10 480,66 720,38 C960,10 1200,62 1440,34 L1440,80 L0,80 Z",
    line: "M0,38 C240,10 480,66 720,38 C960,10 1200,62 1440,34",
  },
  {
    fill: "M0,30 C320,68 640,8 960,42 C1160,62 1320,22 1440,36 L1440,80 L0,80 Z",
    line: "M0,30 C320,68 640,8 960,42 C1160,62 1320,22 1440,36",
  },
  {
    fill: "M0,44 C260,14 540,58 840,26 C1080,4 1280,54 1440,30 L1440,80 L0,80 Z",
    line: "M0,44 C260,14 540,58 840,26 C1080,4 1280,54 1440,30",
  },
];

function WavyDottedDivider({
  topColor,
  bottomColor,
  variant = 0,
}: {
  topColor: string;
  bottomColor: string;
  variant?: number;
}) {
  const wave = WAVE_PATHS[variant % WAVE_PATHS.length];
  return (
    <div
      style={{ backgroundColor: topColor }}
      className="w-full overflow-hidden leading-none select-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="w-full h-12 sm:h-16 block"
      >
        <path d={wave.fill} fill={bottomColor} />
        <path
          d={wave.line}
          fill="none"
          stroke="#1560BD"
          strokeOpacity="0.32"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="2 12"
          className="animate-dash-flow"
        />
      </svg>
    </div>
  );
}

const BG_CURVES = [
  "M-80,80 C280,220 560,10 960,140 C1220,225 1380,90 1520,170",
  "M1520,90 C1120,250 760,20 340,180 C120,260 -40,110 -100,190",
  "M-80,190 C320,40 680,270 1080,110 C1280,30 1420,180 1520,120",
  "M1520,170 C1140,20 740,240 320,90 C110,15 -40,190 -100,120",
];

export default function LandingPage() {
  const router = useRouter();
  const { user } = useApp();

  useEffect(() => {
    document.title = "Delegato: run your MUN in one link";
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
      {/* ========================================================
          HEADER
      ======================================================== */}
      <header className="w-full bg-[#1560BD] border-b border-white/20">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between gap-4">
          <Link href="/" className="inline-block shrink-0" aria-label="Delegato">
            <img
              src={getAssetUrl("/branding/delegato-logo-transparent.png")}
              alt="Delegato"
              className="h-10 sm:h-12 w-auto object-contain"
            />
          </Link>

          <nav className="flex items-center gap-5 sm:gap-8 text-base font-bold">
            <a
              href="#features"
              className="text-white hover:text-[#FFD23F] transition-colors"
            >
              Features
            </a>

            <Link
              href="/conferences"
              className="text-white hover:text-[#FFD23F] transition-colors hidden md:inline"
            >
              Browse events
            </Link>

            {user ? (
              <Link
                href="/organizer/conferences"
                className="text-white hover:text-[#FFD23F] transition-colors hidden sm:inline"
              >
                My conferences
              </Link>
            ) : (
              <Link
                href="/login"
                className="text-white hover:text-[#FFD23F] transition-colors hidden sm:inline"
              >
                Log in
              </Link>
            )}

            <button
              type="button"
              onClick={handleCreateConferenceClick}
              className="bg-[#FFD23F] hover:bg-yellow-400 text-[#0B1B33] font-heading font-extrabold text-base px-5 py-2.5 rounded-lg cursor-pointer whitespace-nowrap"
            >
              Create your conference
            </button>
          </nav>
        </div>
      </header>

      {/* ========================================================
          SECTION 1: IMPROVED BLUE HERO WITH PHONE SCREEN
      ======================================================== */}
      <section className="bg-[#1560BD] text-white pt-14 sm:pt-20 pb-20 sm:pb-28">
        <div className="max-w-6xl mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          <div className="flex-1 max-w-2xl">
            <h1 className="font-heading font-extrabold text-5xl sm:text-6xl lg:text-[72px] tracking-[-0.03em] text-white leading-[1.03]">
              Run your MUN{" "}
              <span className="text-[#FFD23F] block sm:inline">in one link.</span>
            </h1>

            <p className="font-heading font-bold text-2xl sm:text-[28px] text-white mt-7 leading-snug">
              Registration, payments, and allotment without spreadsheets. Free to start.
            </p>

            <p className="text-lg text-blue-100 mt-5 leading-relaxed max-w-xl">
              Anyone who has organized a conference knows the headache. Google Forms with missing phone numbers. Delegates sending cropped payment screenshots on WhatsApp at midnight. Three people claiming the same portfolio in UNSC. Delegato gives your secretariat one clean system for delegate intake.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                type="button"
                onClick={handleCreateConferenceClick}
                className="bg-[#FFD23F] hover:bg-yellow-400 text-[#0B1B33] font-heading font-extrabold text-lg px-8 py-4 rounded-xl cursor-pointer text-center"
              >
                Create your conference
              </button>

              <Link
                href="/status"
                className="bg-[#0F4C96] border-2 border-white/75 text-white hover:bg-white hover:text-[#0B1B33] font-heading font-bold text-lg px-7 py-4 rounded-xl text-center transition-colors"
              >
                Check registration status
              </Link>
            </div>

            <p className="text-base text-blue-100 mt-6 font-medium">
              Free to start. No credit card needed. Ready in five minutes.
            </p>
          </div>

          {/* Crisp Flat Phone Screen Mockup */}
          <div className="flex-none select-none">
            <div className="w-[292px] sm:w-[306px] rounded-[46px] bg-[#0B1B33] p-3 border-[3px] border-[#081528]">
              {/* Top Speaker Notch */}
              <div className="w-24 h-5 bg-[#060F1D] rounded-full mx-auto mb-2.5 flex items-center justify-between px-3">
                <div className="w-10 h-1.5 rounded-full bg-[#182947]" />
                <div className="w-2 h-2 rounded-full bg-[#1560BD]" />
              </div>

              {/* Inner Screen */}
              <div className="w-full rounded-[34px] bg-[#0F4C96] border border-[#1E6CD1] p-5 flex flex-col justify-between text-white min-h-[504px]">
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

                    <div className="font-heading font-extrabold text-5xl text-[#0B1B33] my-3 tracking-tight">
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

      {/* ========================================================
          SECTION 2: FEATURES TAB (FULL-WIDTH SECTIONS + WAVY DOTTED DIVIDERS)
      ======================================================== */}
      <section id="features" className="relative bg-[#F2F7FE] text-[#0B1B33] overflow-hidden">
        {/* Features Section Header */}
        <div className="relative z-10 max-w-6xl mx-auto px-6 pt-20 sm:pt-28 pb-12 sm:pb-16">
          <ScrollPop>
            <div className="max-w-3xl">
              <h2 className="font-heading font-extrabold text-4xl sm:text-5xl text-[#0B1B33] tracking-tight">
                Features built for conference week
              </h2>
              <p className="text-lg sm:text-xl text-neutral-700 mt-4 leading-relaxed">
                Every tool inside Delegato exists to save your secretariat hours of manual sorting, payment checking, and WhatsApp back and forth.
              </p>
            </div>
          </ScrollPop>
        </div>

        {/* One-by-One Full-Width Feature Sections */}
        <div className="relative z-10">
          {FEATURES.map((feature, index) => {
            const prevColor = index === 0 ? "#F2F7FE" : FEATURES[index - 1].bgColor;
            const bgCurve = BG_CURVES[index % BG_CURVES.length];
            return (
              <React.Fragment key={feature.id}>
                <WavyDottedDivider
                  topColor={prevColor}
                  bottomColor={feature.bgColor}
                  variant={index}
                />

                <div
                  style={{ backgroundColor: feature.bgColor }}
                  className="relative w-full py-14 sm:py-20 overflow-hidden"
                >
                  {/* Large, low-opacity light-blue curvy dashed line in the background */}
                  <svg
                    className="absolute inset-0 w-full h-full pointer-events-none select-none z-0"
                    viewBox="0 0 1440 320"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d={bgCurve}
                      fill="none"
                      stroke="#4E95EE"
                      strokeOpacity="0.22"
                      strokeWidth="4"
                      strokeDasharray="22 16"
                      strokeLinecap="round"
                      className="animate-dash-flow-reverse"
                    />
                  </svg>

                  <ScrollPop delayMs={60}>
                    <div
                      className={`relative z-10 max-w-6xl mx-auto px-6 flex flex-col ${
                        feature.reverse ? "lg:flex-row-reverse" : "lg:flex-row"
                      } items-center gap-10 lg:gap-14`}
                    >
                      {/* Feature Copy */}
                      <div className="flex-1 lg:max-w-[46%]">
                        <div className="font-heading font-extrabold text-2xl text-[#1560BD]">
                          {feature.number}
                        </div>
                        <h3 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-[42px] text-[#0B1B33] mt-3 leading-tight">
                          {feature.title}
                        </h3>
                        <p className="text-base sm:text-lg text-[#1F3554] mt-5 leading-relaxed">
                          {feature.description}
                        </p>
                        <p className="text-base font-heading font-bold text-[#1560BD] mt-6 pt-5 border-t border-[#1560BD]/20">
                          {feature.note}
                        </p>
                      </div>

                      {/* Bigger Fitting Feature Illustration with Faded Borders */}
                      <div className="w-full lg:w-[54%] flex items-center justify-center">
                        <img
                          src={getAssetUrl(feature.image)}
                          alt={feature.imageAlt}
                          style={{
                            borderRadius: "80%",
                            maskImage:
                              "linear-gradient(to right, transparent 0%, black 11%, black 89%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 11%, black 89%, transparent 100%)",
                            WebkitMaskImage:
                              "linear-gradient(to right, transparent 0%, black 11%, black 89%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 11%, black 89%, transparent 100%)",
                            maskComposite: "intersect",
                            WebkitMaskComposite: "source-in",
                          }}
                          className="w-auto max-w-full max-h-[420px] sm:max-h-[460px] object-contain"
                        />
                      </div>
                    </div>
                  </ScrollPop>
                </div>
              </React.Fragment>
            );
          })}

          <WavyDottedDivider
            topColor={FEATURES[FEATURES.length - 1].bgColor}
            bottomColor="#FFFFFF"
            variant={2}
          />
        </div>
      </section>

      {/* ========================================================
          SECTION 3: WHITE SECTION FOR THE 3 STEPS
      ======================================================== */}
      <section className="bg-white text-[#0B1B33] py-20 sm:py-32">
        <div className="max-w-5xl mx-auto px-6">
          <ScrollPop>
            <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-[#0B1B33] tracking-tight">
              How you run your conference
            </h2>
          </ScrollPop>

          <div className="mt-16 sm:mt-24 space-y-16 sm:space-y-24">
            {/* Step 1 */}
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
                    Add your committees and available countries. Set registration deadlines and delegate fees. Your conference gets its own link.
                  </p>
                </div>
              </div>
            </ScrollPop>

            {/* Step 2 */}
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
                    Send the link in school delegations and WhatsApp groups. Delegates fill their details on mobile and pick three committee preferences.
                  </p>
                </div>
              </div>
            </ScrollPop>

            {/* Step 3 */}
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
                    Check payment transaction numbers in one table. Allot delegates based on their ranked choices with one click. Delegates see their placard on their phone.
                  </p>
                </div>
              </div>
            </ScrollPop>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 4: BACK TO BLUE FOR BENEFITS WITH THIN RULES
      ======================================================== */}
      <section className="bg-[#1560BD] text-white py-20 sm:py-28">
        <div className="max-w-5xl mx-auto px-6">
          <ScrollPop>
            <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
              What you avoid
            </h2>
            <p className="text-lg sm:text-xl text-blue-100 mt-4 max-w-2xl">
              The problems that usually keep the secretariat awake the week before the conference.
            </p>
          </ScrollPop>

          <div className="mt-14 max-w-3xl">
            <ScrollPop delayMs={60}>
              <div className="pt-8 pb-8 border-t border-white/20">
                <h3 className="font-heading font-bold text-xl sm:text-2xl text-white">
                  No more lost payment screenshots
                </h3>
                <p className="text-base sm:text-lg text-blue-100 mt-2 leading-relaxed">
                  Delegates submit transaction numbers and payment receipts directly in the form. You mark them verified with one click instead of scrolling through WhatsApp photos.
                </p>
              </div>
            </ScrollPop>

            <ScrollPop delayMs={100}>
              <div className="pt-8 pb-8 border-t border-white/20">
                <h3 className="font-heading font-bold text-xl sm:text-2xl text-white">
                  No double country claims
                </h3>
                <p className="text-base sm:text-lg text-blue-100 mt-2 leading-relaxed">
                  When a delegate picks their preferred portfolios, the list shows what is open. You never have two people arguing over who paid first for the United States.
                </p>
              </div>
            </ScrollPop>

            <ScrollPop delayMs={140}>
              <div className="pt-8 pb-8 border-t border-white/20">
                <h3 className="font-heading font-bold text-xl sm:text-2xl text-white">
                  No spreadsheet formulas breaking at midnight
                </h3>
                <p className="text-base sm:text-lg text-blue-100 mt-2 leading-relaxed">
                  Seat counts, delegate intake, and payment status update on their own. You do not need to build complex formulas or lock columns before sharing with your executive board.
                </p>
              </div>
            </ScrollPop>

            <ScrollPop delayMs={180}>
              <div className="pt-8 pb-8 border-t border-white/20">
                <h3 className="font-heading font-bold text-xl sm:text-2xl text-white">
                  School delegations handled cleanly
                </h3>
                <p className="text-base sm:text-lg text-blue-100 mt-2 leading-relaxed">
                  Faculty advisors and head delegates can register their entire school group together. You see the total count, total fee, and individual delegate details in one entry.
                </p>
              </div>
            </ScrollPop>

            <ScrollPop delayMs={220}>
              <div className="pt-8 pb-8 border-t border-white/20 border-b">
                <h3 className="font-heading font-bold text-xl sm:text-2xl text-white">
                  Delegates stop asking for status updates
                </h3>
                <p className="text-base sm:text-lg text-blue-100 mt-2 leading-relaxed">
                  Every delegate has a status page using their registration number. Once you publish allotments, their placard and committee show up on their phone.
                </p>
              </div>
            </ScrollPop>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 5: FLAT YELLOW CLOSING BAND
      ======================================================== */}
      <section className="bg-[#FFD23F] text-[#0B1B33] py-20 sm:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <ScrollPop>
            <div className="max-w-2xl">
              <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-[#0B1B33] tracking-tight leading-tight">
                Start your conference today
              </h2>
              <p className="text-lg sm:text-xl font-medium text-[#0B1B33] mt-4">
                Free to start. Open your registrations and share your link today.
              </p>
              <div className="mt-8">
                <button
                  type="button"
                  onClick={handleCreateConferenceClick}
                  className="bg-[#0B1B33] hover:bg-black text-white font-heading font-extrabold text-lg px-8 py-4 rounded-xl cursor-pointer"
                >
                  Create your conference
                </button>
              </div>
            </div>
          </ScrollPop>
        </div>
      </section>

      {/* ========================================================
          FOOTER
      ======================================================== */}
      <footer className="bg-[#0d4182] text-white py-14 sm:py-16">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
          <div className="text-base font-bold text-white">
            Delegato, for MUN. Made in Delhi.
          </div>

          <nav className="flex items-center gap-6 sm:gap-8 flex-wrap text-base font-medium text-blue-100">
            <a href="#features" className="hover:text-white hover:underline">
              Features
            </a>
            <Link href="/conferences" className="hover:text-white hover:underline">
              Browse events
            </Link>
            <Link href="/status" className="hover:text-white hover:underline">
              Check status
            </Link>
            <Link
              href={user ? "/organizer/conferences" : "/login"}
              className="hover:text-white hover:underline"
            >
              {user ? "My conferences" : "Log in"}
            </Link>
            <Link href="/terms" className="hover:text-white hover:underline">
              Terms
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
