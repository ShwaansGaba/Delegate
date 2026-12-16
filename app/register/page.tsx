"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/lib/AppContext";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Button } from "@/components/ui/Button";
import { SearchableSelect } from "@/components/ui/SearchableSelect";
import { CredentialReview } from "@/components/mun/CredentialReview";
import { DELHI_NCR_SCHOOLS } from "@/lib/schools";

export default function IndividualRegisterPage() {
  const router = useRouter();
  const { committees, portfolios, event, theme, loadEventById, refreshPortfoliosLive, addRegistration } = useApp();

  const primaryColor = event.branding?.primaryColor || theme.primaryColor || "#1560BD";
  const accentColor = event.branding?.accentColor || theme.secondaryColor || "#FFD23F";
  const bgEffect = event.branding?.backgroundEffect || theme.backgroundEffect || "none";

  // Load conference from URL query param if present
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      const sp = new URLSearchParams(window.location.search);
      const evParam = sp.get("event") || sp.get("eventId");
      if (evParam && evParam !== event.id) {
        loadEventById(evParam);
      }
    }
  }, [event.id, loadEventById]);

  // Wizard steps:
  // Step 1: Name
  // Step 2: Contact, School & Class
  // Step 3: Committee 1 + 3 Portfolios
  // Step 4: Committee 2 + 3 Portfolios
  // Step 5: Committee 3 + 3 Portfolios
  // Step 6: Credential Review
  const [step, setStep] = useState<number>(1);
  const totalSteps = 6;

  // Form state
  const [name, setName] = useState("");

  React.useEffect(() => {
    document.title = event.name ? `Register - ${event.name} | Delegato` : "Register for MUN | Delegato";
  }, [event.name]);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [school, setSchool] = useState("");
  const [classYear, setClassYear] = useState("12");
  const [experienceMunsInput, setExperienceMunsInput] = useState("0");
  const experienceMuns = Math.max(0, parseInt(experienceMunsInput || "0", 10) || 0);
  const [schoolSearchQuery, setSchoolSearchQuery] = useState("");

  // Committee preferences
  // Each committee has 1 chosen committeeId and 3 chosen portfolioIds
  const [pref1Comm, setPref1Comm] = useState("");
  const [pref1Port1, setPref1Port1] = useState("");
  const [pref1Port2, setPref1Port2] = useState("");
  const [pref1Port3, setPref1Port3] = useState("");

  const [pref2Comm, setPref2Comm] = useState("");
  const [pref2Port1, setPref2Port1] = useState("");
  const [pref2Port2, setPref2Port2] = useState("");
  const [pref2Port3, setPref2Port3] = useState("");

  const [pref3Comm, setPref3Comm] = useState("");
  const [pref3Port1, setPref3Port1] = useState("");
  const [pref3Port2, setPref3Port2] = useState("");
  const [pref3Port3, setPref3Port3] = useState("");

  // Sync committee defaults from conference
  React.useEffect(() => {
    if (committees.length > 0) {
      if (!pref1Comm && committees[0]) setPref1Comm(committees[0].id);
      if (!pref2Comm && committees[1]) setPref2Comm(committees[1].id);
      if (!pref3Comm && committees[2]) setPref3Comm(committees[2].id);
    }
  }, [committees]);

  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Helper to get portfolio options for a committee, excluding already selected portfolios (sorted alphabetically)
  const getPortOptions = (committeeId: string, currentSelectedIds: string[]) => {
    return portfolios
      .filter((p) => p.committeeId === committeeId)
      .filter((p) => !currentSelectedIds.includes(p.id))
      .map((p) => ({
        id: p.id,
        name: p.countryName,
        code: p.code,
        isTaken: event.rules.showTakenPortfoliosLive ? p.status === "taken" : false,
      }))
      .sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: "base" }));
  };

  const handleNext = () => {
    setErrorMsg("");
    if (step === 1) {
      if (!name.trim() || name.trim().length < 2) {
        setErrorMsg("Please enter your full name (at least 2 characters).");
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!school.trim() || school.trim().length < 2) {
        setErrorMsg("Please enter or select your school.");
        return;
      }
      if (!email.trim()) {
        setErrorMsg("Please enter your email address.");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setErrorMsg("Please enter a valid email address.");
        return;
      }
      if (!phone.trim()) {
        setErrorMsg("Please enter your phone number.");
        return;
      }
      if (phone.trim().replace(/\D/g, "").length < 8) {
        setErrorMsg("Please enter a valid phone number (at least 8 digits).");
        return;
      }
      setStep(3);
      refreshPortfoliosLive();
    } else if (step === 3) {
      if (!pref1Comm || !pref1Port1 || !pref1Port2 || !pref1Port3) {
        setErrorMsg("Please select all 3 portfolio choices for Committee 1.");
        return;
      }
      if (new Set([pref1Port1, pref1Port2, pref1Port3]).size !== 3) {
        setErrorMsg("Please choose 3 distinct portfolios for Committee 1.");
        return;
      }
      setStep(4);
    } else if (step === 4) {
      if (!pref2Comm || !pref2Port1 || !pref2Port2 || !pref2Port3) {
        setErrorMsg("Please select all 3 portfolio choices for Committee 2.");
        return;
      }
      if (new Set([pref2Port1, pref2Port2, pref2Port3]).size !== 3) {
        setErrorMsg("Please choose 3 distinct portfolios for Committee 2.");
        return;
      }
      if (pref2Comm === pref1Comm) {
        setErrorMsg("Please choose a different committee for your second preference.");
        return;
      }
      setStep(5);
    } else if (step === 5) {
      if (!pref3Comm || !pref3Port1 || !pref3Port2 || !pref3Port3) {
        setErrorMsg("Please select all 3 portfolio choices for Committee 3.");
        return;
      }
      if (new Set([pref3Port1, pref3Port2, pref3Port3]).size !== 3) {
        setErrorMsg("Please choose 3 distinct portfolios for Committee 3.");
        return;
      }
      if (pref3Comm === pref1Comm || pref3Comm === pref2Comm) {
        setErrorMsg("Please choose 3 different committees.");
        return;
      }
      setStep(6);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setErrorMsg("");
      setStep(step - 1);
    } else {
      router.push("/");
    }
  };

  const handleContinuousKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement | HTMLSelectElement>,
    idx: number
  ) => {
    const isSelect = e.currentTarget.tagName === "SELECT";
    if (e.key === "ArrowUp" && (!isSelect || e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      document.querySelector<HTMLElement>(`[data-ind-field="${Math.max(0, idx - 1)}"]`)?.focus();
    } else if ((e.key === "ArrowDown" || e.key === "Enter") && (!isSelect || e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      document.querySelector<HTMLElement>(`[data-ind-field="${Math.min(17, idx + 1)}"]`)?.focus();
    }
  };

  const handleContinuousSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    if (!name.trim() || name.trim().length < 2) {
      setErrorMsg("Please enter your full name (at least 2 characters).");
      return;
    }
    if (!school.trim() || school.trim().length < 2) {
      setErrorMsg("Please enter or select your school.");
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (!phone.trim() || phone.trim().replace(/\D/g, "").length < 8) {
      setErrorMsg("Please enter a valid phone number (at least 8 digits).");
      return;
    }
    if (
      !pref1Comm || !pref1Port1 || !pref1Port2 || !pref1Port3 ||
      !pref2Comm || !pref2Port1 || !pref2Port2 || !pref2Port3 ||
      !pref3Comm || !pref3Port1 || !pref3Port2 || !pref3Port3
    ) {
      setErrorMsg("Please complete all 3 committee preferences and 3 portfolio choices for each.");
      return;
    }
    if (new Set([pref1Comm, pref2Comm, pref3Comm]).size !== 3) {
      setErrorMsg("Please choose 3 distinct committees.");
      return;
    }
    if (
      new Set([pref1Port1, pref1Port2, pref1Port3]).size !== 3 ||
      new Set([pref2Port1, pref2Port2, pref2Port3]).size !== 3 ||
      new Set([pref3Port1, pref3Port2, pref3Port3]).size !== 3
    ) {
      setErrorMsg("Please choose 3 distinct portfolios within each committee.");
      return;
    }
    await handleConfirmRegistration();
  };

  const handleConfirmRegistration = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      const newReg = await addRegistration({
        eventId: event.id || "conference",
        delegateName: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        school: school.trim(),
        classYear,
        experienceMuns,
        registrationType: "individual",
        paymentStatus: "unpaid",
        feeAmount: event.fee || 2500,
        preferences: [
          {
            committeeRank: 1,
            committeeId: pref1Comm,
            portfolioIds: [pref1Port1, pref1Port2, pref1Port3],
          },
          {
            committeeRank: 2,
            committeeId: pref2Comm,
            portfolioIds: [pref2Port1, pref2Port2, pref2Port3],
          },
          {
            committeeRank: 3,
            committeeId: pref3Comm,
            portfolioIds: [pref3Port1, pref3Port2, pref3Port3],
          },
        ],
      });

      const nextUrl = `/register/confirmation?num=${encodeURIComponent(newReg.registrationNumber)}&event=${encodeURIComponent(event.id)}`;
      router.push(nextUrl);
    } catch (err) {
      console.error("Error creating registration:", err);
      setIsSubmitting(false);
      setErrorMsg("Failed to complete registration. Please try again.");
    }
  };

  // Build review data for Step 6
  const getPortName = (id: string) => {
    return portfolios.find((p) => p.id === id)?.countryName || id;
  };

  const getCommName = (id: string) => {
    return committees.find((c) => c.id === id)?.name || id.toUpperCase();
  };

  const reviewPreferences = [
    {
      committeeName: getCommName(pref1Comm),
      portfolios: [getPortName(pref1Port1), getPortName(pref1Port2), getPortName(pref1Port3)],
    },
    {
      committeeName: getCommName(pref2Comm),
      portfolios: [getPortName(pref2Port1), getPortName(pref2Port2), getPortName(pref2Port3)],
    },
    {
      committeeName: getCommName(pref3Comm),
      portfolios: [getPortName(pref3Port1), getPortName(pref3Port2), getPortName(pref3Port3)],
    },
  ];

  const isPaused = event.status === "paused" || !!event.rules?.isRegistrationsPaused;

  if (isPaused) {
    return (
      <main
        className="min-h-[100dvh] flex flex-col justify-center items-center px-4 py-10 text-center"
        style={{ backgroundColor: primaryColor }}
        data-bg-effect={bgEffect}
      >
        <div className="max-w-md w-full bg-white text-[#0B1B33] rounded-3xl p-8 shadow-2xl space-y-5 animate-fadeIn">
          <div className="w-16 h-16 mx-auto rounded-full bg-amber-100 flex items-center justify-center text-3xl">
            ⏸️
          </div>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0B1B33]">
            Registrations Temporarily Paused
          </h1>
          <p className="text-neutral-600 font-medium text-sm sm:text-base leading-relaxed">
            The secretariat for <span className="font-bold text-[#1560BD]">{event.name || "this MUN"}</span> has temporarily paused incoming registrations.
          </p>
          <p className="text-xs text-neutral-500">
            Please check back shortly or check your existing registration status.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row gap-2.5 justify-center">
            <button
              type="button"
              onClick={() => router.push("/status")}
              className="bg-[#1560BD] text-white px-5 py-3 rounded-xl font-bold text-sm hover:bg-blue-700 transition-colors cursor-pointer"
            >
              Check My Status
            </button>
            <button
              type="button"
              onClick={() => router.push("/conferences")}
              className="border-2 border-gray-200 text-gray-700 px-5 py-3 rounded-xl font-bold text-sm hover:bg-gray-50 transition-colors cursor-pointer"
            >
              Browse Other MUNs
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main
      className="min-h-[100dvh] flex flex-col justify-between px-3.5 py-3 sm:px-8 sm:py-8 overflow-y-auto overflow-x-hidden pb-10 sm:pb-8 page-transition relative"
      style={{
        backgroundColor: primaryColor,
        ...(event.branding?.backgroundImageUrl
          ? {
              backgroundImage: `linear-gradient(rgba(11, 27, 51, 0.72), rgba(11, 27, 51, 0.78)), url(${event.branding.backgroundImageUrl})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundAttachment: "fixed",
            }
          : {}),
      }}
      data-bg-effect={event.branding?.backgroundImageUrl ? "none" : bgEffect}
    >
      <div className="max-w-[420px] md:max-w-3xl w-full mx-auto flex-1 flex flex-col justify-between">
        {/* Custom Organization / School Logo at Top */}
        {event.branding?.logoUrl && (
          <div className="flex justify-center pt-1 pb-2">
            <img
              src={event.branding.logoUrl}
              alt={event.name || "Organization Logo"}
              className="h-12 sm:h-14 w-auto max-w-[180px] object-contain rounded-xl bg-white/95 px-2.5 py-1 shadow-sm"
            />
          </div>
        )}

        {/* Progress bar with back arrow (mobile) */}
        <div className="md:hidden">
          <ProgressBar
            currentStep={step}
            totalSteps={totalSteps}
            onBack={handleBack}
          />
        </div>

        {/* Conference Header Card */}
        <div className="bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 mt-2 mb-1 text-white flex items-center justify-between">
          <div className="truncate mr-2">
            <span className="text-[11px] sm:text-xs uppercase tracking-wider text-blue-200 block font-bold">Registering for</span>
            <span className="text-sm sm:text-base font-heading font-extrabold truncate block">{event.name || "MUN Conference"}</span>
          </div>
          <div className="text-right shrink-0">
            <span className="text-[11px] sm:text-xs uppercase tracking-wider text-blue-200 block font-bold">Delegate Fee</span>
            <span className="text-sm sm:text-base font-heading font-extrabold text-[#FFD23F]">₹{(event.fee || 2500).toLocaleString()}</span>
          </div>
        </div>

        {errorMsg && (
          <div className="bg-[#FFD23F] text-[#0B1B33] p-3.5 sm:p-4 rounded-xl sm:rounded-2xl font-bold mt-2 sm:mt-4 text-sm sm:text-base">
            {errorMsg}
          </div>
        )}

        {/* DESKTOP / LAPTOP CONTINUOUS SINGLE-PAGE FORM */}
        <form onSubmit={handleContinuousSubmit} className="hidden md:block space-y-6 pt-5 pb-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-heading font-extrabold text-white">
                Delegate Registration
              </h1>
              <p className="text-blue-100 text-sm mt-1">
                Complete your details and committee preferences below. Use Up/Down arrow keys to jump between fields.
              </p>
            </div>
            <Link href="/conferences" className="text-sm font-bold text-[#FFD23F] hover:underline">
              ← Back to Events
            </Link>
          </div>

          <div className="bg-white text-[#0B1B33] rounded-3xl p-7 space-y-5 shadow-xl">
            <h2 className="text-xl font-heading font-extrabold border-b border-neutral-100 pb-2">
              1. Personal &amp; School Details
            </h2>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">Full Name *</label>
                <input
                  type="text"
                  data-ind-field={0}
                  onKeyDown={(e) => handleContinuousKeyDown(e, 0)}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aarav Mehta"
                  className="w-full bg-neutral-100 rounded-xl px-4 py-3 text-base font-bold outline-none focus:ring-2 focus:ring-[#1560BD]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">School / Institution *</label>
                <input
                  type="text"
                  list="delhi-ncr-schools-ind-desktop"
                  data-ind-field={1}
                  onKeyDown={(e) => handleContinuousKeyDown(e, 1)}
                  value={school}
                  onChange={(e) => setSchool(e.target.value)}
                  placeholder="Type school name..."
                  className="w-full bg-neutral-100 rounded-xl px-4 py-3 text-base font-bold outline-none focus:ring-2 focus:ring-[#1560BD]"
                />
                <datalist id="delhi-ncr-schools-ind-desktop">
                  {DELHI_NCR_SCHOOLS.map((s) => (
                    <option key={s} value={s} />
                  ))}
                </datalist>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">Email Address *</label>
                <input
                  type="email"
                  data-ind-field={2}
                  onKeyDown={(e) => handleContinuousKeyDown(e, 2)}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="aarav@example.com"
                  className="w-full bg-neutral-100 rounded-xl px-4 py-3 text-base font-medium outline-none focus:ring-2 focus:ring-[#1560BD]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">Phone Number *</label>
                <input
                  type="tel"
                  data-ind-field={3}
                  onKeyDown={(e) => handleContinuousKeyDown(e, 3)}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="98765 43210"
                  className="w-full bg-neutral-100 rounded-xl px-4 py-3 text-base font-medium outline-none focus:ring-2 focus:ring-[#1560BD]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">Class</label>
                <select
                  data-ind-field={4}
                  onKeyDown={(e) => handleContinuousKeyDown(e, 4)}
                  value={classYear}
                  onChange={(e) => setClassYear(e.target.value)}
                  className="w-full bg-neutral-100 rounded-xl px-4 py-3 text-base font-bold outline-none focus:ring-2 focus:ring-[#1560BD]"
                >
                  {["6", "7", "8", "9", "10", "11", "12"].map((c) => (
                    <option key={c} value={c}>Class {c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">Past MUNs Attended</label>
                <input
                  type="text"
                  inputMode="numeric"
                  data-ind-field={5}
                  onKeyDown={(e) => handleContinuousKeyDown(e, 5)}
                  value={experienceMunsInput}
                  onChange={(e) => setExperienceMunsInput(e.target.value.replace(/\D/g, ""))}
                  placeholder="0"
                  className="w-full bg-neutral-100 rounded-xl px-4 py-3 text-base font-bold outline-none focus:ring-2 focus:ring-[#1560BD]"
                />
              </div>
            </div>

            {/* Committee Preferences 1, 2, 3 */}
            <h2 className="text-xl font-heading font-extrabold border-b border-neutral-100 pb-2 pt-3">
              2. Committee &amp; Portfolio Preferences
            </h2>

            {[
              {
                rank: 1,
                comm: pref1Comm,
                setComm: (v: string) => {
                  setPref1Comm(v);
                  setPref1Port1("");
                  setPref1Port2("");
                  setPref1Port3("");
                },
                p1: pref1Port1,
                setP1: setPref1Port1,
                p2: pref1Port2,
                setP2: setPref1Port2,
                p3: pref1Port3,
                setP3: setPref1Port3,
                excludeComms: [] as string[],
                baseIdx: 6,
              },
              {
                rank: 2,
                comm: pref2Comm,
                setComm: (v: string) => {
                  setPref2Comm(v);
                  setPref2Port1("");
                  setPref2Port2("");
                  setPref2Port3("");
                },
                p1: pref2Port1,
                setP1: setPref2Port1,
                p2: pref2Port2,
                setP2: setPref2Port2,
                p3: pref2Port3,
                setP3: setPref2Port3,
                excludeComms: [pref1Comm].filter(Boolean),
                baseIdx: 10,
              },
              {
                rank: 3,
                comm: pref3Comm,
                setComm: (v: string) => {
                  setPref3Comm(v);
                  setPref3Port1("");
                  setPref3Port2("");
                  setPref3Port3("");
                },
                p1: pref3Port1,
                setP1: setPref3Port1,
                p2: pref3Port2,
                setP2: setPref3Port2,
                p3: pref3Port3,
                setP3: setPref3Port3,
                excludeComms: [pref1Comm, pref2Comm].filter(Boolean),
                baseIdx: 14,
              },
            ].map((pref) => (
              <div key={pref.rank} className="bg-[#F4F8FE] border border-[#D6E6F9] rounded-2xl p-4 space-y-3">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#1560BD]">
                  Preference {pref.rank} *
                </div>
                <div className="grid grid-cols-4 gap-3">
                  <select
                    data-ind-field={pref.baseIdx}
                    onKeyDown={(e) => handleContinuousKeyDown(e, pref.baseIdx)}
                    value={pref.comm}
                    onChange={(e) => pref.setComm(e.target.value)}
                    className="bg-white border border-neutral-200 rounded-xl px-3 py-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-[#1560BD]"
                  >
                    <option value="">Select Committee</option>
                    {committees
                      .filter((c) => !pref.excludeComms.includes(c.id))
                      .map((c) => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                  </select>

                  {[
                    { val: pref.p1, set: pref.setP1, excl: [pref.p2, pref.p3], label: "1st Portfolio", offset: 1 },
                    { val: pref.p2, set: pref.setP2, excl: [pref.p1, pref.p3], label: "2nd Portfolio", offset: 2 },
                    { val: pref.p3, set: pref.setP3, excl: [pref.p1, pref.p2], label: "3rd Portfolio", offset: 3 },
                  ].map((pItem) => (
                    <select
                      key={pItem.offset}
                      data-ind-field={pref.baseIdx + pItem.offset}
                      onKeyDown={(e) => handleContinuousKeyDown(e, pref.baseIdx + pItem.offset)}
                      value={pItem.val}
                      onChange={(e) => pItem.set(e.target.value)}
                      className="bg-white border border-neutral-200 rounded-xl px-3 py-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-[#1560BD]"
                    >
                      <option value="">{pItem.label}</option>
                      {getPortOptions(pref.comm, pItem.excl.filter(Boolean)).map((o) => (
                        <option key={o.id} value={o.id}>
                          {o.name}{o.isTaken ? " (Taken)" : ""}
                        </option>
                      ))}
                    </select>
                  ))}
                </div>
              </div>
            ))}

            <div className="pt-3 border-t border-neutral-100 flex items-center justify-between gap-4">
              <div className="text-xs text-neutral-500">
                By submitting, you confirm parental/guardian consent (if under 18) and agree to our{" "}
                <Link href="/terms" target="_blank" className="text-[#1560BD] font-bold underline">
                  Terms &amp; Conditions
                </Link>.
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-[#FFD23F] hover:bg-yellow-400 text-[#0B1B33] font-heading font-extrabold text-lg px-8 py-3.5 rounded-xl cursor-pointer shrink-0 disabled:opacity-50"
              >
                {isSubmitting ? "Submitting..." : `Confirm Registration (₹${(event.fee || 2500).toLocaleString("en-IN")})`}
              </button>
            </div>
          </div>
        </form>

        {/* MOBILE 1-QUESTION-PER-SCREEN WIZARD */}
        <div className="md:hidden flex-1 flex flex-col">

        {/* STEP 1: What is your name? (Page 3) */}
        {step === 1 && (
          <div key="step-1" className="flex-1 flex flex-col justify-between pt-2 sm:pt-4 page-transition">
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-white leading-tight">
                What is your <br />
                name?
              </h1>

              <div className="pt-2 sm:pt-4">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aarav Mehta"
                  autoFocus
                  className="w-full bg-white text-[#0B1B33] rounded-xl sm:rounded-2xl p-3.5 sm:p-5 text-xl sm:text-2xl font-heading font-extrabold outline-none placeholder:text-neutral-400 input-smooth focus:ring-4 focus:ring-blue-300"
                />
              </div>
            </div>

            <div className="pt-4 pb-4 sm:pt-6 sm:pb-2 mt-auto space-y-2">
              <Button onClick={handleNext}>Next</Button>
              <p className="text-[11px] text-white/75 text-center leading-tight">
                By registering, you confirm parental/guardian consent and agree to Delegato&apos;s{" "}
                <Link href="/terms" target="_blank" className="underline font-bold text-[#FFD23F] hover:text-white">
                  Terms &amp; Conditions
                </Link>
                . Delegato is not liable for event disputes.
              </p>
            </div>
          </div>
        )}

        {/* STEP 2: Where do you study? (Page 4) */}
        {step === 2 && (
          <div key="step-2" className="flex-1 flex flex-col justify-between pt-2 sm:pt-4 page-transition">
            <div className="space-y-3 sm:space-y-5">
              <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-white leading-tight">
                Where do you <br />
                study?
              </h1>

              {/* School typable search */}
              <div className="space-y-2 sm:space-y-3">
                <input
                  type="text"
                  value={schoolSearchQuery !== "" ? schoolSearchQuery : school}
                  onChange={(e) => {
                    setSchoolSearchQuery(e.target.value);
                    setSchool(e.target.value);
                  }}
                  placeholder="Type school name..."
                  className="w-full bg-white text-[#0B1B33] rounded-xl sm:rounded-2xl p-3 sm:p-4 text-base sm:text-lg font-heading font-bold outline-none placeholder:text-neutral-400 input-smooth focus:ring-4 focus:ring-blue-300"
                />

                {/* Suggestions ONLY when someone starts typing */}
                {schoolSearchQuery.trim().length > 0 && (
                  <div className="space-y-1.5 sm:space-y-2 max-h-56 overflow-y-auto">
                    {DELHI_NCR_SCHOOLS.filter((s) =>
                      s.toLowerCase().includes(schoolSearchQuery.toLowerCase())
                    )
                      .slice(0, 6)
                      .map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => {
                            setSchool(s);
                            setSchoolSearchQuery("");
                          }}
                          className={`w-full bg-white text-[#0B1B33] rounded-xl sm:rounded-2xl p-3 sm:p-4 text-left text-sm sm:text-lg font-heading font-extrabold transition-colors cursor-pointer ${
                            school === s ? "ring-4 ring-[#FFD23F]" : "hover:bg-neutral-50"
                          }`}
                        >
                          {s}
                        </button>
                      ))}

                    <button
                      type="button"
                      onClick={() => {
                        setSchool(schoolSearchQuery.trim());
                        setSchoolSearchQuery("");
                      }}
                      className="w-full bg-white text-[#0B1B33] rounded-xl sm:rounded-2xl p-3 sm:p-4 text-left text-sm sm:text-lg font-heading font-extrabold hover:bg-neutral-50 cursor-pointer"
                    >
                      Add &ldquo;{schoolSearchQuery.trim()}&rdquo; as a new school
                    </button>
                  </div>
                )}
              </div>

              {/* Contact info - Email & Phone Mandatory */}
              <div className="space-y-2 sm:space-y-3 pt-1">
                <div>
                  <label className="block text-xs sm:text-sm font-heading font-bold text-white/90 mb-1">
                    Email address *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="aarav@example.com"
                    required
                    className="w-full bg-white text-[#0B1B33] rounded-xl sm:rounded-2xl p-3 sm:p-4 text-base sm:text-lg font-medium outline-none placeholder:text-neutral-400 input-smooth"
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-heading font-bold text-white/90 mb-1">
                    Phone number *
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="98765 43210"
                    required
                    className="w-full bg-white text-[#0B1B33] rounded-xl sm:rounded-2xl p-3 sm:p-4 text-base sm:text-lg font-medium outline-none placeholder:text-neutral-400 input-smooth"
                  />
                </div>
              </div>

              {/* Class pills: 6 to 12 */}
              <div className="pt-1">
                <label className="block text-base sm:text-xl font-heading font-extrabold text-white mb-2">
                  Which class?
                </label>
                <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5 sm:gap-2">
                  {["6", "7", "8", "9", "10", "11", "12"].map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setClassYear(c)}
                      className={`h-10 sm:h-12 rounded-xl text-base sm:text-xl font-heading font-extrabold transition-colors cursor-pointer flex items-center justify-center ${
                        classYear === c
                          ? "bg-white text-[#0B1B33]"
                          : "border-2 border-white text-white hover:bg-white/10"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Experience (Text / Numeric Input) */}
              <div className="pt-1">
                <label className="block text-base sm:text-xl font-heading font-extrabold text-white mb-1.5">
                  Past MUNs attended
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  value={experienceMunsInput}
                  onChange={(e) => {
                    const digits = e.target.value.replace(/\D/g, "");
                    setExperienceMunsInput(digits);
                  }}
                  placeholder="Enter number (e.g. 0, 3, 10)"
                  className="w-full bg-white text-[#0B1B33] rounded-xl sm:rounded-2xl p-3 sm:p-4 text-base sm:text-lg font-heading font-bold outline-none placeholder:text-neutral-400 input-smooth focus:ring-4 focus:ring-blue-300"
                />
              </div>
            </div>

            <div className="pt-4 pb-4 sm:pt-6 sm:pb-2 mt-auto">
              <Button onClick={handleNext}>Next</Button>
            </div>
          </div>
        )}

        {/* STEP 3: Committee 1 (Page 5) */}
        {step === 3 && (
          <div key="step-3" className="flex-1 flex flex-col justify-between pt-2 sm:pt-4 page-transition">
            <div className="space-y-4 sm:space-y-6">
              <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-white leading-tight">
                Your first <br />
                committee
              </h1>

              <div>
                <SearchableSelect
                  label="Committee"
                  value={pref1Comm}
                  options={committees.map((c) => ({ id: c.id, name: c.name }))}
                  onSelect={(opt) => {
                    setPref1Comm(opt.id);
                    setPref1Port1("");
                    setPref1Port2("");
                    setPref1Port3("");
                  }}
                  sheetTitle="Pick committee"
                />
              </div>

              <div className="space-y-2 sm:space-y-3">
                <label className="block text-base sm:text-xl font-heading font-extrabold text-white">
                  Your 3 portfolios, in order
                </label>

                {/* Portfolio 1 */}
                <SearchableSelect
                  value={pref1Port1}
                  placeholder="1. Type a portfolio"
                  sheetTitle="Pick portfolio 1"
                  sheetSubtitle={`For ${getCommName(pref1Comm)}`}
                  options={getPortOptions(pref1Comm, [pref1Port2, pref1Port3].filter(Boolean))}
                  onSelect={(opt) => setPref1Port1(opt.id)}
                />

                {/* Portfolio 2 */}
                <SearchableSelect
                  value={pref1Port2}
                  placeholder="2. Type a portfolio"
                  sheetTitle="Pick portfolio 2"
                  sheetSubtitle={`For ${getCommName(pref1Comm)}`}
                  options={getPortOptions(pref1Comm, [pref1Port1, pref1Port3].filter(Boolean))}
                  onSelect={(opt) => setPref1Port2(opt.id)}
                />

                {/* Portfolio 3 (Matches Page 5 & 6) */}
                <SearchableSelect
                  value={pref1Port3}
                  placeholder="3. Type a portfolio"
                  sheetTitle="Pick portfolio 3"
                  sheetSubtitle={`For ${getCommName(pref1Comm)}`}
                  options={getPortOptions(pref1Comm, [pref1Port1, pref1Port2].filter(Boolean))}
                  onSelect={(opt) => setPref1Port3(opt.id)}
                />
              </div>
            </div>

            <div className="pt-4 pb-4 sm:pt-6 sm:pb-2 mt-auto">
              <Button onClick={handleNext}>Next</Button>
            </div>
          </div>
        )}

        {/* STEP 4: Committee 2 */}
        {step === 4 && (
          <div key="step-4" className="flex-1 flex flex-col justify-between pt-2 sm:pt-4 page-transition">
            <div className="space-y-4 sm:space-y-6">
              <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-white leading-tight">
                Your second <br />
                committee
              </h1>

              <div>
                <SearchableSelect
                  label="Committee"
                  value={pref2Comm}
                  options={committees
                    .filter((c) => c.id !== pref1Comm)
                    .map((c) => ({ id: c.id, name: c.name }))}
                  onSelect={(opt) => {
                    setPref2Comm(opt.id);
                    setPref2Port1("");
                    setPref2Port2("");
                    setPref2Port3("");
                  }}
                  sheetTitle="Pick committee 2"
                />
              </div>

              <div className="space-y-2 sm:space-y-3">
                <label className="block text-base sm:text-xl font-heading font-extrabold text-white">
                  Your 3 portfolios, in order
                </label>

                <SearchableSelect
                  value={pref2Port1}
                  placeholder="1. Type a portfolio"
                  sheetTitle="Pick portfolio 1"
                  sheetSubtitle={`For ${getCommName(pref2Comm)}`}
                  options={getPortOptions(pref2Comm, [pref2Port2, pref2Port3].filter(Boolean))}
                  onSelect={(opt) => setPref2Port1(opt.id)}
                />

                <SearchableSelect
                  value={pref2Port2}
                  placeholder="2. Type a portfolio"
                  sheetTitle="Pick portfolio 2"
                  sheetSubtitle={`For ${getCommName(pref2Comm)}`}
                  options={getPortOptions(pref2Comm, [pref2Port1, pref2Port3].filter(Boolean))}
                  onSelect={(opt) => setPref2Port2(opt.id)}
                />

                <SearchableSelect
                  value={pref2Port3}
                  placeholder="3. Type a portfolio"
                  sheetTitle="Pick portfolio 3"
                  sheetSubtitle={`For ${getCommName(pref2Comm)}`}
                  options={getPortOptions(pref2Comm, [pref2Port1, pref2Port2].filter(Boolean))}
                  onSelect={(opt) => setPref2Port3(opt.id)}
                />
              </div>
            </div>

            <div className="pt-4 pb-4 sm:pt-6 sm:pb-2 mt-auto">
              <Button onClick={handleNext}>Next</Button>
            </div>
          </div>
        )}

        {/* STEP 5: Committee 3 */}
        {step === 5 && (
          <div key="step-5" className="flex-1 flex flex-col justify-between pt-2 sm:pt-4 page-transition">
            <div className="space-y-4 sm:space-y-6">
              <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-white leading-tight">
                Your third <br />
                committee
              </h1>

              <div>
                <SearchableSelect
                  label="Committee"
                  value={pref3Comm}
                  options={committees
                    .filter((c) => c.id !== pref1Comm && c.id !== pref2Comm)
                    .map((c) => ({ id: c.id, name: c.name }))}
                  onSelect={(opt) => {
                    setPref3Comm(opt.id);
                    setPref3Port1("");
                    setPref3Port2("");
                    setPref3Port3("");
                  }}
                  sheetTitle="Pick committee 3"
                />
              </div>

              <div className="space-y-2 sm:space-y-3">
                <label className="block text-base sm:text-xl font-heading font-extrabold text-white">
                  Your 3 portfolios, in order
                </label>

                <SearchableSelect
                  value={pref3Port1}
                  placeholder="1. Type a portfolio"
                  sheetTitle="Pick portfolio 1"
                  sheetSubtitle={`For ${getCommName(pref3Comm)}`}
                  options={getPortOptions(pref3Comm, [pref3Port2, pref3Port3].filter(Boolean))}
                  onSelect={(opt) => setPref3Port1(opt.id)}
                />

                <SearchableSelect
                  value={pref3Port2}
                  placeholder="2. Type a portfolio"
                  sheetTitle="Pick portfolio 2"
                  sheetSubtitle={`For ${getCommName(pref3Comm)}`}
                  options={getPortOptions(pref3Comm, [pref3Port1, pref3Port3].filter(Boolean))}
                  onSelect={(opt) => setPref3Port2(opt.id)}
                />

                <SearchableSelect
                  value={pref3Port3}
                  placeholder="3. Type a portfolio"
                  sheetTitle="Pick portfolio 3"
                  sheetSubtitle={`For ${getCommName(pref3Comm)}`}
                  options={getPortOptions(pref3Comm, [pref3Port1, pref3Port2].filter(Boolean))}
                  onSelect={(opt) => setPref3Port3(opt.id)}
                />
              </div>
            </div>

            <div className="pt-4 pb-4 sm:pt-6 sm:pb-2 mt-auto">
              <Button onClick={handleNext}>Next</Button>
            </div>
          </div>
        )}

        {/* STEP 6: Check your details (Page 7) */}
        {step === 6 && (
          <div key="step-6" className="flex-1 flex flex-col justify-between pt-3 sm:pt-6 page-transition">
            <div className="space-y-4 sm:space-y-6">
              <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-white leading-tight">
                Check your <br />
                details
              </h1>

              <CredentialReview
                name={name}
                school={school}
                classYear={classYear}
                preferences={reviewPreferences}
                fee={event.fee}
                onChangeSomething={() => setStep(1)}
                onConfirm={handleConfirmRegistration}
                isSubmitting={isSubmitting}
              />
            </div>
          </div>
        )}
        </div>
      </div>
    </main>
  );
}
