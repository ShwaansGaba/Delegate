"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/lib/AppContext";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Button } from "@/components/ui/Button";
import { Row } from "@/components/ui/Row";
import { SearchableSelect } from "@/components/ui/SearchableSelect";
import { CommitteePreference } from "@/lib/types";
import { DELHI_NCR_SCHOOLS } from "@/lib/schools";

interface TeamMember {
  name: string;
  email: string;
  phone: string;
  classYear: string;
  experienceMuns: string;
  pref1Comm: string;
  pref1Port1: string;
  pref1Port2: string;
  pref1Port3: string;
  pref2Comm: string;
  pref2Port1: string;
  pref2Port2: string;
  pref2Port3: string;
  pref3Comm: string;
  pref3Port1: string;
  pref3Port2: string;
  pref3Port3: string;
  hasDetails: boolean;
}

function createEmptyMember(defaultComms: string[]): TeamMember {
  return {
    name: "",
    email: "",
    phone: "",
    classYear: "12",
    experienceMuns: "0",
    pref1Comm: defaultComms[0] || "",
    pref1Port1: "",
    pref1Port2: "",
    pref1Port3: "",
    pref2Comm: defaultComms[1] || "",
    pref2Port1: "",
    pref2Port2: "",
    pref2Port3: "",
    pref3Comm: defaultComms[2] || "",
    pref3Port1: "",
    pref3Port2: "",
    pref3Port3: "",
    hasDetails: false,
  };
}

export default function SchoolTeamRegistrationPage() {
  const router = useRouter();
  const { event, committees, portfolios, theme, loadEventById, refreshPortfoliosLive, addRegistration } = useApp();

  const primaryColor = event.branding?.primaryColor || theme.primaryColor || "#1560BD";
  const bgEffect = event.branding?.backgroundEffect || theme.backgroundEffect || "none";

  const [schoolName, setSchoolName] = useState("");
  const [headDelegateName, setHeadDelegateName] = useState("");
  const [teamSize, setTeamSize] = useState(3);
  const [step, setStep] = useState<"delegates" | "review">("delegates");
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [customPerStudentFee, setCustomPerStudentFee] = useState<number | null>(null);
  const [customTotalFee, setCustomTotalFee] = useState<number | null>(null);

  const [members, setMembers] = useState<TeamMember[]>(() =>
    Array.from({ length: 3 }, () => createEmptyMember([]))
  );

  // Member edit modal state
  const [activeModalIndex, setActiveModalIndex] = useState<number | null>(null);
  const [draftMember, setDraftMember] = useState<TeamMember | null>(null);
  const [modalError, setModalError] = useState("");

  // Load conference & optional school delegation link overrides from URL query params
  useEffect(() => {
    if (typeof window !== "undefined") {
      const sp = new URLSearchParams(window.location.search);
      const evParam = sp.get("event") || sp.get("eventId");
      if (evParam && evParam !== event.id) {
        loadEventById(evParam);
      }
      const schoolParam = sp.get("school");
      if (schoolParam && schoolParam.trim()) {
        setSchoolName(schoolParam.trim());
      }
      const feeParam = sp.get("fee");
      if (feeParam && !isNaN(Number(feeParam)) && Number(feeParam) >= 0) {
        setCustomPerStudentFee(Number(feeParam));
      }
      const totalFeeParam = sp.get("totalFee");
      if (totalFeeParam && !isNaN(Number(totalFeeParam)) && Number(totalFeeParam) >= 0) {
        setCustomTotalFee(Number(totalFeeParam));
      }
      const sizeParam = sp.get("size");
      if (sizeParam && !isNaN(Number(sizeParam))) {
        const clamped = Math.max(2, Math.min(20, Math.round(Number(sizeParam))));
        setTeamSize(clamped);
        setMembers((prev) => {
          if (clamped > prev.length) {
            return [
              ...prev,
              ...Array.from({ length: clamped - prev.length }, () => createEmptyMember([])),
            ];
          }
          return prev.slice(0, clamped);
        });
      }
    }
  }, [event.id, loadEventById]);

  useEffect(() => {
    document.title = event.name ? `Team Registration - ${event.name} | Delegato` : "School Team Registration | Delegato";
  }, [event.name]);

  // Seed default committees on empty members once committees load
  useEffect(() => {
    if (committees.length > 0) {
      const defaults = [committees[0]?.id || "", committees[1]?.id || "", committees[2]?.id || ""];
      setMembers((prev) =>
        prev.map((m) =>
          m.pref1Comm
            ? m
            : {
                ...m,
                pref1Comm: defaults[0],
                pref2Comm: defaults[1],
                pref3Comm: defaults[2],
              }
        )
      );
    }
  }, [committees]);

  const perStudentFee =
    customPerStudentFee !== null
      ? customPerStudentFee
      : event.schoolFeePerStudent ?? event.fee ?? 2000;
  const totalFee = customTotalFee !== null ? customTotalFee : teamSize * perStudentFee;

  const handleAdjustSize = (delta: number) => {
    const newSize = Math.max(2, Math.min(20, teamSize + delta));
    setTeamSize(newSize);
    const defaultComms = [committees[0]?.id || "", committees[1]?.id || "", committees[2]?.id || ""];
    if (newSize > members.length) {
      const extra = Array.from({ length: newSize - members.length }, () =>
        createEmptyMember(defaultComms)
      );
      setMembers([...members, ...extra]);
    } else if (newSize < members.length) {
      setMembers(members.slice(0, newSize));
    }
  };

  const getPortOptions = (committeeId: string, excludeIds: string[]) => {
    return portfolios
      .filter((p) => p.committeeId === committeeId)
      .filter((p) => !excludeIds.includes(p.id))
      .map((p) => ({
        id: p.id,
        name: p.countryName,
        code: p.code,
        isTaken: event.rules.showTakenPortfoliosLive ? p.status === "taken" : false,
      }))
      .sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: "base" }));
  };

  const getCommName = (id: string) =>
    committees.find((c) => c.id === id)?.name || "";

  const openMemberEditor = (index: number) => {
    refreshPortfoliosLive();
    const m = members[index];
    const defaults = [committees[0]?.id || "", committees[1]?.id || "", committees[2]?.id || ""];
    setDraftMember({
      ...m,
      pref1Comm: m.pref1Comm || defaults[0],
      pref2Comm: m.pref2Comm || defaults[1],
      pref3Comm: m.pref3Comm || defaults[2],
    });
    setModalError("");
    setActiveModalIndex(index);
  };

  const handleSaveMember = () => {
    if (activeModalIndex === null || !draftMember) return;
    setModalError("");

    if (!draftMember.name.trim() || draftMember.name.trim().length < 2) {
      setModalError("Please enter the delegate's full name (at least 2 characters).");
      return;
    }
    if (!draftMember.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draftMember.email.trim())) {
      setModalError("Please enter a valid email address.");
      return;
    }
    if (!draftMember.phone.trim() || draftMember.phone.trim().replace(/\D/g, "").length < 8) {
      setModalError("Please enter a valid phone number (at least 8 digits).");
      return;
    }

    if (committees.length >= 3) {
      if (
        !draftMember.pref1Comm || !draftMember.pref1Port1 || !draftMember.pref1Port2 || !draftMember.pref1Port3 ||
        !draftMember.pref2Comm || !draftMember.pref2Port1 || !draftMember.pref2Port2 || !draftMember.pref2Port3 ||
        !draftMember.pref3Comm || !draftMember.pref3Port1 || !draftMember.pref3Port2 || !draftMember.pref3Port3
      ) {
        setModalError("Please select all 3 committees and 3 portfolio choices for each committee.");
        return;
      }

      if (new Set([draftMember.pref1Comm, draftMember.pref2Comm, draftMember.pref3Comm]).size !== 3) {
        setModalError("Please choose 3 distinct committees.");
        return;
      }
      if (
        new Set([draftMember.pref1Port1, draftMember.pref1Port2, draftMember.pref1Port3]).size !== 3 ||
        new Set([draftMember.pref2Port1, draftMember.pref2Port2, draftMember.pref2Port3]).size !== 3 ||
        new Set([draftMember.pref3Port1, draftMember.pref3Port2, draftMember.pref3Port3]).size !== 3
      ) {
        setModalError("All 3 portfolio choices within a committee must be distinct.");
        return;
      }
    }

    const updated = [...members];
    updated[activeModalIndex] = {
      ...draftMember,
      name: draftMember.name.trim(),
      email: draftMember.email.trim(),
      phone: draftMember.phone.trim(),
      hasDetails: true,
    };
    setMembers(updated);
    setActiveModalIndex(null);
    setDraftMember(null);
    setErrorMsg("");
  };

  const handleProceedToReview = () => {
    setErrorMsg("");
    if (!schoolName.trim() || schoolName.trim().length < 2) {
      setErrorMsg("Please enter a valid school/delegation name (at least 2 characters).");
      return;
    }
    if (!headDelegateName.trim() || headDelegateName.trim().length < 2) {
      setErrorMsg("Please enter a valid head delegate / advisor name (at least 2 characters).");
      return;
    }

    const incompleteIndex = members.slice(0, teamSize).findIndex((m) => !m.hasDetails);
    if (incompleteIndex !== -1) {
      setErrorMsg(
        `Delegate ${incompleteIndex + 1} has not been set up yet. Click Delegate ${incompleteIndex + 1} to add their details and committee preferences.`
      );
      return;
    }

    setStep("review");
  };

  const handleGridKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement | HTMLSelectElement>,
    row: number,
    col: number
  ) => {
    const isSelect = e.currentTarget.tagName === "SELECT";
    const inputEl = !isSelect ? (e.currentTarget as HTMLInputElement) : null;
    let nextRow = row;
    let nextCol = col;
    let shouldMove = false;

    if (e.key === "ArrowUp" && (!isSelect || e.ctrlKey || e.metaKey)) {
      nextRow = Math.max(0, row - 1);
      shouldMove = true;
    } else if ((e.key === "ArrowDown" || e.key === "Enter") && (!isSelect || e.ctrlKey || e.metaKey)) {
      nextRow = Math.min(teamSize - 1, row + 1);
      shouldMove = true;
    } else if (e.key === "ArrowLeft") {
      if (isSelect || (inputEl && inputEl.selectionStart === 0 && inputEl.selectionEnd === 0)) {
        nextCol = Math.max(0, col - 1);
        shouldMove = true;
      }
    } else if (e.key === "ArrowRight") {
      if (
        isSelect ||
        (inputEl &&
          inputEl.selectionStart === inputEl.value.length &&
          inputEl.selectionEnd === inputEl.value.length)
      ) {
        nextCol = Math.min(committees.length >= 3 ? 16 : 4, col + 1);
        shouldMove = true;
      }
    }

    if (shouldMove && (nextRow !== row || nextCol !== col)) {
      e.preventDefault();
      const target = document.querySelector<HTMLElement>(
        `[data-grid-row="${nextRow}"][data-grid-col="${nextCol}"]`
      );
      target?.focus();
    }
  };

  const updateMemberField = (index: number, patch: Partial<TeamMember>) => {
    setMembers((prev) => {
      const next = [...prev];
      const updated = { ...next[index], ...patch };
      const hasBasic =
        updated.name.trim().length >= 2 &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(updated.email.trim()) &&
        updated.phone.trim().replace(/\D/g, "").length >= 8;
      const hasComms =
        committees.length < 3 ||
        (Boolean(
          updated.pref1Comm &&
            updated.pref1Port1 &&
            updated.pref1Port2 &&
            updated.pref1Port3 &&
            updated.pref2Comm &&
            updated.pref2Port1 &&
            updated.pref2Port2 &&
            updated.pref2Port3 &&
            updated.pref3Comm &&
            updated.pref3Port1 &&
            updated.pref3Port2 &&
            updated.pref3Port3
        ) &&
          new Set([updated.pref1Comm, updated.pref2Comm, updated.pref3Comm]).size === 3 &&
          new Set([updated.pref1Port1, updated.pref1Port2, updated.pref1Port3]).size === 3 &&
          new Set([updated.pref2Port1, updated.pref2Port2, updated.pref2Port3]).size === 3 &&
          new Set([updated.pref3Port1, updated.pref3Port2, updated.pref3Port3]).size === 3);

      updated.hasDetails = Boolean(hasBasic && hasComms);
      next[index] = updated;
      return next;
    });
  };

  const handleConfirmTeam = async () => {
    if (isSubmitting) return;
    const incompleteIndex = members.slice(0, teamSize).findIndex((m) => !m.hasDetails);
    if (incompleteIndex !== -1) {
      setErrorMsg(`Please complete details for Delegate ${incompleteIndex + 1} before submitting.`);
      return;
    }

    setIsSubmitting(true);
    try {
      const baseFee =
        customTotalFee !== null ? Math.floor(customTotalFee / teamSize) : perStudentFee;
      const remainder =
        customTotalFee !== null ? customTotalFee - baseFee * teamSize : 0;

      let firstRegNumber = "";
      for (let i = 0; i < teamSize; i++) {
        const m = members[i];
        const prefs: CommitteePreference[] =
          committees.length >= 3
            ? [
                {
                  committeeRank: 1,
                  committeeId: m.pref1Comm,
                  portfolioIds: [m.pref1Port1, m.pref1Port2, m.pref1Port3],
                },
                {
                  committeeRank: 2,
                  committeeId: m.pref2Comm,
                  portfolioIds: [m.pref2Port1, m.pref2Port2, m.pref2Port3],
                },
                {
                  committeeRank: 3,
                  committeeId: m.pref3Comm,
                  portfolioIds: [m.pref3Port1, m.pref3Port2, m.pref3Port3],
                },
              ]
            : [];

        const created = await addRegistration({
          eventId: event.id,
          delegateName: m.name,
          email: m.email,
          phone: m.phone,
          school: schoolName.trim(),
          classYear: m.classYear || "12",
          experienceMuns: Math.max(0, parseInt(m.experienceMuns || "0", 10) || 0),
          registrationType: "school_team",
          paymentStatus: "unpaid",
          feeAmount: i === 0 ? baseFee + remainder : baseFee,
          preferences: prefs,
        });

        if (i === 0) {
          firstRegNumber = created.registrationNumber;
        }
      }

      router.push(
        `/register/confirmation?num=${encodeURIComponent(firstRegNumber)}&team=true&event=${encodeURIComponent(event.id)}`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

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
            The secretariat for <span className="font-bold text-[#1560BD]">{event.name || "this MUN"}</span> has temporarily paused incoming team registrations.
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
      className="min-h-[100dvh] flex flex-col justify-between px-3.5 py-4 sm:px-8 sm:py-8 overflow-y-auto overflow-x-hidden pb-10 sm:pb-8 page-transition relative"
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
      <div className="max-w-md md:max-w-7xl w-full mx-auto flex-1 flex flex-col">
        {event.branding?.logoUrl && (
          <div className="flex justify-center pt-1 pb-2">
            <img
              src={event.branding.logoUrl}
              alt={event.name || "Organization Logo"}
              className="h-12 sm:h-14 w-auto max-w-[180px] object-contain rounded-xl bg-white/95 px-2.5 py-1 shadow-sm"
            />
          </div>
        )}

        <div className="md:hidden">
          <ProgressBar
            currentStep={step === "delegates" ? 1 : 2}
            totalSteps={2}
            onBack={() => {
              if (step === "review") setStep("delegates");
              else router.push("/");
            }}
          />
        </div>

        {/* Conference Header Card */}
        <div className="bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 mt-2 mb-1 text-white flex items-center justify-between">
          <div className="truncate mr-2">
            <span className="text-[11px] sm:text-xs uppercase tracking-wider text-blue-200 block font-bold">School Team for</span>
            <span className="text-sm sm:text-base font-heading font-extrabold truncate block">{event.name || "MUN Conference"}</span>
          </div>
          <div className="text-right shrink-0">
            <span className="text-[11px] sm:text-xs uppercase tracking-wider text-blue-200 block font-bold">
              {customTotalFee !== null ? "Total Fee" : "Per Student"}
            </span>
            <span className="text-sm sm:text-base font-heading font-extrabold text-[#FFD23F]">
              ₹{(customTotalFee !== null ? customTotalFee : perStudentFee).toLocaleString("en-IN")}
            </span>
          </div>
        </div>

        {/* DESKTOP / LAPTOP EXCEL-STYLE TABULAR FORM */}
        <div className="hidden md:flex flex-col flex-1 pt-5 space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-4xl font-heading font-extrabold text-white leading-tight">
                School Delegation Sheet
              </h1>
              <p className="text-base text-blue-100 mt-1">
                {teamSize} delegates · ₹{totalFee.toLocaleString("en-IN")} total · Use arrow keys or Tab to move across cells.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleAdjustSize(-1)}
                disabled={teamSize <= 2}
                className="bg-white/20 hover:bg-white/30 text-white rounded-xl px-4 py-2.5 text-sm font-heading font-extrabold cursor-pointer disabled:opacity-40"
              >
                - Row
              </button>
              <div className="bg-white text-[#0B1B33] rounded-xl px-4 py-2 text-lg font-heading font-extrabold">
                {teamSize} Delegates
              </div>
              <button
                type="button"
                onClick={() => handleAdjustSize(1)}
                disabled={teamSize >= 20}
                className="bg-white/20 hover:bg-white/30 text-white rounded-xl px-4 py-2.5 text-sm font-heading font-extrabold cursor-pointer disabled:opacity-40"
              >
                + Row
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-blue-100 mb-1">
                School / Institution Name *
              </label>
              <input
                type="text"
                list="delhi-ncr-schools-team"
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
                placeholder="Type school / institution name..."
                className="w-full bg-white text-[#0B1B33] rounded-xl px-4 py-3 text-base font-heading font-bold outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-blue-100 mb-1">
                Head Delegate / Faculty Advisor Name *
              </label>
              <input
                type="text"
                value={headDelegateName}
                onChange={(e) => setHeadDelegateName(e.target.value)}
                placeholder="Head delegate / Faculty advisor name"
                className="w-full bg-white text-[#0B1B33] rounded-xl px-4 py-3 text-base font-medium outline-none"
              />
            </div>
          </div>

          {/* Spreadsheet Table */}
          <div className="bg-white text-[#0B1B33] rounded-2xl overflow-x-auto border border-neutral-300 shadow-lg">
            <table className="w-full border-collapse text-xs sm:text-sm min-w-[1400px]">
              <thead className="bg-[#0F4C96] text-white">
                <tr>
                  <th className="border border-white/15 px-2.5 py-2.5 text-left font-bold w-10">#</th>
                  <th className="border border-white/15 px-2.5 py-2.5 text-left font-bold min-w-[160px]">Full Name *</th>
                  <th className="border border-white/15 px-2.5 py-2.5 text-left font-bold min-w-[180px]">Email *</th>
                  <th className="border border-white/15 px-2.5 py-2.5 text-left font-bold min-w-[130px]">Phone *</th>
                  <th className="border border-white/15 px-2.5 py-2.5 text-left font-bold w-20">Class</th>
                  <th className="border border-white/15 px-2.5 py-2.5 text-left font-bold w-24">Past MUNs</th>
                  {committees.length >= 3 && (
                    <>
                      <th className="border border-white/15 px-2.5 py-2.5 text-left font-bold min-w-[340px]">Preference 1 (Committee &amp; 3 Portfolios) *</th>
                      <th className="border border-white/15 px-2.5 py-2.5 text-left font-bold min-w-[340px]">Preference 2 (Committee &amp; 3 Portfolios) *</th>
                      <th className="border border-white/15 px-2.5 py-2.5 text-left font-bold min-w-[340px]">Preference 3 (Committee &amp; 3 Portfolios) *</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody>
                {members.slice(0, teamSize).map((m, rIdx) => (
                  <tr key={rIdx} className={rIdx % 2 === 0 ? "bg-white" : "bg-[#F8FBFF]"}>
                    <td className="border border-neutral-200 px-2.5 py-2 font-bold text-neutral-500 text-center">
                      {rIdx + 1}
                    </td>
                    <td className="border border-neutral-200 p-0">
                      <input
                        type="text"
                        data-grid-row={rIdx}
                        data-grid-col={0}
                        onKeyDown={(e) => handleGridKeyDown(e, rIdx, 0)}
                        value={m.name}
                        onChange={(e) => updateMemberField(rIdx, { name: e.target.value })}
                        placeholder="Delegate name"
                        className="w-full px-2.5 py-2.5 bg-transparent outline-none focus:bg-[#EAF1FB] focus:ring-2 focus:ring-inset focus:ring-[#1560BD] font-semibold"
                      />
                    </td>
                    <td className="border border-neutral-200 p-0">
                      <input
                        type="email"
                        data-grid-row={rIdx}
                        data-grid-col={1}
                        onKeyDown={(e) => handleGridKeyDown(e, rIdx, 1)}
                        value={m.email}
                        onChange={(e) => updateMemberField(rIdx, { email: e.target.value })}
                        placeholder="email@school.edu"
                        className="w-full px-2.5 py-2.5 bg-transparent outline-none focus:bg-[#EAF1FB] focus:ring-2 focus:ring-inset focus:ring-[#1560BD]"
                      />
                    </td>
                    <td className="border border-neutral-200 p-0">
                      <input
                        type="tel"
                        data-grid-row={rIdx}
                        data-grid-col={2}
                        onKeyDown={(e) => handleGridKeyDown(e, rIdx, 2)}
                        value={m.phone}
                        onChange={(e) => updateMemberField(rIdx, { phone: e.target.value })}
                        placeholder="9876543210"
                        className="w-full px-2.5 py-2.5 bg-transparent outline-none focus:bg-[#EAF1FB] focus:ring-2 focus:ring-inset focus:ring-[#1560BD]"
                      />
                    </td>
                    <td className="border border-neutral-200 p-0">
                      <select
                        data-grid-row={rIdx}
                        data-grid-col={3}
                        onKeyDown={(e) => handleGridKeyDown(e, rIdx, 3)}
                        value={m.classYear}
                        onChange={(e) => updateMemberField(rIdx, { classYear: e.target.value })}
                        className="w-full px-2 py-2.5 bg-transparent outline-none focus:bg-[#EAF1FB] font-semibold"
                      >
                        {["6", "7", "8", "9", "10", "11", "12"].map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </td>
                    <td className="border border-neutral-200 p-0">
                      <input
                        type="text"
                        inputMode="numeric"
                        data-grid-row={rIdx}
                        data-grid-col={4}
                        onKeyDown={(e) => handleGridKeyDown(e, rIdx, 4)}
                        value={m.experienceMuns}
                        onChange={(e) =>
                          updateMemberField(rIdx, { experienceMuns: e.target.value.replace(/\D/g, "") })
                        }
                        placeholder="0"
                        className="w-full px-2.5 py-2.5 bg-transparent outline-none focus:bg-[#EAF1FB] focus:ring-2 focus:ring-inset focus:ring-[#1560BD] text-center font-semibold"
                      />
                    </td>

                    {committees.length >= 3 &&
                      [1, 2, 3].map((rank) => {
                        const baseCol = 5 + (rank - 1) * 4;
                        const commKey = `pref${rank}Comm` as "pref1Comm" | "pref2Comm" | "pref3Comm";
                        const p1Key = `pref${rank}Port1` as "pref1Port1" | "pref2Port1" | "pref3Port1";
                        const p2Key = `pref${rank}Port2` as "pref1Port2" | "pref2Port2" | "pref3Port2";
                        const p3Key = `pref${rank}Port3` as "pref1Port3" | "pref2Port3" | "pref3Port3";
                        const commId = m[commKey];
                        const otherComms = [1, 2, 3]
                          .filter((r) => r !== rank)
                          .map((r) => m[`pref${r}Comm` as "pref1Comm" | "pref2Comm" | "pref3Comm"]);

                        return (
                          <td key={rank} className="border border-neutral-200 p-1.5">
                            <div className="grid grid-cols-4 gap-1">
                              <select
                                data-grid-row={rIdx}
                                data-grid-col={baseCol}
                                onKeyDown={(e) => handleGridKeyDown(e, rIdx, baseCol)}
                                value={commId}
                                onChange={(e) =>
                                  updateMemberField(rIdx, {
                                    [commKey]: e.target.value,
                                    [p1Key]: "",
                                    [p2Key]: "",
                                    [p3Key]: "",
                                  } as Partial<TeamMember>)
                                }
                                className="bg-neutral-100 rounded px-1.5 py-1.5 text-xs font-bold outline-none focus:ring-1 focus:ring-[#1560BD]"
                              >
                                <option value="">Comm</option>
                                {committees
                                  .filter((c) => !otherComms.includes(c.id))
                                  .map((c) => (
                                    <option key={c.id} value={c.id}>{c.name}</option>
                                  ))}
                              </select>

                              {[p1Key, p2Key, p3Key].map((pk, pIdx) => {
                                const otherPorts = [p1Key, p2Key, p3Key]
                                  .filter((k) => k !== pk)
                                  .map((k) => m[k]);
                                const opts = getPortOptions(commId, otherPorts);
                                return (
                                  <select
                                    key={pk}
                                    data-grid-row={rIdx}
                                    data-grid-col={baseCol + 1 + pIdx}
                                    onKeyDown={(e) => handleGridKeyDown(e, rIdx, baseCol + 1 + pIdx)}
                                    value={m[pk]}
                                    onChange={(e) =>
                                      updateMemberField(rIdx, { [pk]: e.target.value } as Partial<TeamMember>)
                                    }
                                    className="bg-neutral-100 rounded px-1.5 py-1.5 text-xs outline-none focus:ring-1 focus:ring-[#1560BD]"
                                  >
                                    <option value="">P{pIdx + 1}</option>
                                    {opts.map((o) => (
                                      <option key={o.id} value={o.id}>
                                        {o.name}{o.isTaken ? " (Taken)" : ""}
                                      </option>
                                    ))}
                                  </select>
                                );
                              })}
                            </div>
                          </td>
                        );
                      })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {errorMsg && (
            <div className="p-3.5 bg-[#FFD23F] text-[#0B1B33] rounded-xl text-sm font-bold">
              {errorMsg}
            </div>
          )}

          <div className="flex items-center justify-between gap-4 pt-1">
            <p className="text-xs text-blue-100 max-w-xl">
              By confirming, you represent that all student delegates have valid parental/guardian consent under our{" "}
              <Link href="/terms" target="_blank" className="text-[#FFD23F] underline font-bold">
                Terms &amp; Conditions
              </Link>.
            </p>
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => {
                setErrorMsg("");
                if (!schoolName.trim() || schoolName.trim().length < 2) {
                  setErrorMsg("Please enter a valid school/institution name.");
                  return;
                }
                if (!headDelegateName.trim() || headDelegateName.trim().length < 2) {
                  setErrorMsg("Please enter a valid head delegate / advisor name.");
                  return;
                }
                const incompleteIndex = members.slice(0, teamSize).findIndex((m) => !m.hasDetails);
                if (incompleteIndex !== -1) {
                  setErrorMsg(
                    `Row ${incompleteIndex + 1} is incomplete. Please fill Name, Email, Phone, and 3 distinct Committee & Portfolio preferences for every delegate.`
                  );
                  return;
                }
                handleConfirmTeam();
              }}
              className="bg-[#FFD23F] hover:bg-yellow-400 text-[#0B1B33] font-heading font-extrabold text-lg px-8 py-3.5 rounded-xl cursor-pointer shrink-0 disabled:opacity-50"
            >
              {isSubmitting ? "Submitting..." : `Confirm ${teamSize} Delegates (₹${totalFee.toLocaleString("en-IN")})`}
            </button>
          </div>
        </div>

        {/* MOBILE FLOW */}
        <div className="md:hidden flex-1 flex flex-col">

        {step === "delegates" ? (
          <div className="flex-1 flex flex-col justify-between pt-5">
            <div className="space-y-5">
              <div>
                <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-white leading-tight">
                  Your delegates
                </h1>
                <p className="text-lg sm:text-2xl text-white font-medium mt-1.5">
                  {teamSize} delegates, ₹{totalFee.toLocaleString("en-IN")} in total.
                </p>
              </div>

              {/* Team Size Stepper */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleAdjustSize(-1)}
                  disabled={teamSize <= 2}
                  className="bg-white/20 hover:bg-white/30 text-white rounded-2xl px-5 py-3 text-lg font-heading font-extrabold transition-colors cursor-pointer disabled:opacity-40"
                >
                  Fewer
                </button>
                <div className="bg-white text-[#0B1B33] rounded-2xl px-6 py-3 text-3xl font-heading font-extrabold flex items-center justify-center min-w-[70px]">
                  {teamSize}
                </div>
                <button
                  type="button"
                  onClick={() => handleAdjustSize(1)}
                  disabled={teamSize >= 20}
                  className="bg-white/20 hover:bg-white/30 text-white rounded-2xl px-5 py-3 text-lg font-heading font-extrabold transition-colors cursor-pointer disabled:opacity-40"
                >
                  More
                </button>
              </div>

              {/* School & Head Delegate Inputs */}
              <div className="space-y-3">
                <input
                  type="text"
                  list="delhi-ncr-schools-team"
                  value={schoolName}
                  onChange={(e) => setSchoolName(e.target.value)}
                  placeholder="Type school / institution name..."
                  className="w-full bg-white text-[#0B1B33] rounded-2xl p-4 text-lg font-heading font-bold outline-none"
                />
                <datalist id="delhi-ncr-schools-team">
                  {DELHI_NCR_SCHOOLS.map((s) => (
                    <option key={s} value={s} />
                  ))}
                </datalist>
                <input
                  type="text"
                  value={headDelegateName}
                  onChange={(e) => setHeadDelegateName(e.target.value)}
                  placeholder="Head delegate / Faculty advisor name"
                  className="w-full bg-white text-[#0B1B33] rounded-2xl p-4 text-base font-medium outline-none"
                />
              </div>

              {/* Delegate List */}
              <div className="space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-blue-100">
                  Tap each delegate to fill details &amp; committee preferences ({members.slice(0, teamSize).filter((m) => m.hasDetails).length}/{teamSize} ready)
                </div>
                {members.slice(0, teamSize).map((member, idx) => (
                  <Row
                    key={idx}
                    title={member.hasDetails ? member.name : `Delegate ${idx + 1} (Incomplete)`}
                    subtitle={
                      member.hasDetails
                        ? `${getCommName(member.pref1Comm)}, ${getCommName(member.pref2Comm)}, ${getCommName(member.pref3Comm)}`
                        : "Tap to add details & committee preferences"
                    }
                    onClick={() => openMemberEditor(idx)}
                  />
                ))}
              </div>
            </div>

            {errorMsg && (
              <div className="mt-4 p-3.5 bg-[#FFD23F] text-[#0B1B33] rounded-xl text-sm font-bold">
                {errorMsg}
              </div>
            )}

            <div className="pt-4 pb-4 sm:pt-6 sm:pb-2 mt-auto">
              <Button onClick={handleProceedToReview}>
                Review team
              </Button>
            </div>
          </div>
        ) : (
          /* Review Step */
          <div className="flex-1 flex flex-col justify-between pt-6">
            <div className="space-y-6">
              <div>
                <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-white leading-tight">
                  Check team <br />
                  details
                </h1>
              </div>

              <div className="bg-white text-[#0B1B33] rounded-3xl p-6 sm:p-8 space-y-4">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0B1B33]">
                    {schoolName}
                  </h3>
                  <p className="text-base sm:text-lg text-neutral-600 font-medium mt-1">
                    Head delegate / Advisor: {headDelegateName}
                  </p>
                </div>

                <div className="border-t border-dashed border-neutral-300 pt-4 space-y-2.5">
                  <div className="text-xl font-heading font-extrabold text-[#0B1B33]">
                    Delegates ({teamSize})
                  </div>
                  {members.slice(0, teamSize).map((m, i) => (
                    <div key={i} className="text-base text-neutral-700 font-medium flex justify-between gap-2">
                      <span className="truncate font-bold">{i + 1}. {m.name}</span>
                      <span className="text-neutral-500 text-sm shrink-0">
                        {[getCommName(m.pref1Comm), getCommName(m.pref2Comm), getCommName(m.pref3Comm)].filter(Boolean).join(" / ")}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-dashed border-neutral-300 pt-4 flex items-center justify-between text-2xl font-heading font-extrabold text-[#0B1B33]">
                  <span>Total fee</span>
                  <span>₹{totalFee.toLocaleString("en-IN")}</span>
                </div>
              </div>

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => setStep("delegates")}
                  className="text-xl font-heading font-bold text-[#FFD23F] hover:underline cursor-pointer"
                >
                  Change something
                </button>
              </div>

              {/* Parental Consent & Dispute Disclaimer Notice */}
              <div className="bg-white/10 border border-white/20 rounded-2xl p-4 text-white text-xs sm:text-sm leading-relaxed space-y-1 text-left">
                <p className="font-bold text-[#FFD23F]">
                  Notice on Parental Consent &amp; Disputes:
                </p>
                <p className="text-white/90">
                  By confirming this team registration, the school / head delegate represents that all student delegates have valid parental/guardian consent. Delegato is an intermediary platform and is not liable for any event-related disputes, cancellations, or refunds.
                </p>
                <p className="pt-1 text-[11px] sm:text-xs text-blue-200">
                  Review our{" "}
                  <Link
                    href="/terms"
                    target="_blank"
                    className="text-[#FFD23F] underline font-bold hover:text-white"
                  >
                    Terms &amp; Conditions
                  </Link>
                  .
                </p>
              </div>
            </div>

            <div className="pt-4 pb-4 sm:pt-6 sm:pb-2 mt-auto">
              <Button onClick={handleConfirmTeam} disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Confirm registration"}
              </Button>
            </div>
          </div>
        )}

        {/* Full Delegate Details & Committee Preferences Modal */}
        {activeModalIndex !== null && draftMember && (
          <div className="fixed inset-0 z-50 bg-[#0B1B33]/85 flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn">
            <div className="bg-white text-[#0B1B33] rounded-t-3xl sm:rounded-3xl p-5 sm:p-7 max-w-lg w-full max-h-[92dvh] overflow-y-auto space-y-4 animate-slideUp">
              <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                <h3 className="text-2xl font-heading font-extrabold">
                  Delegate {activeModalIndex + 1} Details
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setActiveModalIndex(null);
                    setDraftMember(null);
                  }}
                  className="text-neutral-500 hover:text-black text-2xl font-bold cursor-pointer px-2"
                >
                  ×
                </button>
              </div>

              {modalError && (
                <div className="bg-[#FFD23F] text-[#0B1B33] p-3 rounded-xl text-sm font-bold">
                  {modalError}
                </div>
              )}

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={draftMember.name}
                    onChange={(e) => setDraftMember({ ...draftMember, name: e.target.value })}
                    placeholder="e.g. Aarav Mehta"
                    className="w-full bg-neutral-100 rounded-xl p-3 text-base font-bold outline-none focus:ring-2 focus:ring-[#1560BD]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={draftMember.email}
                      onChange={(e) => setDraftMember({ ...draftMember, email: e.target.value })}
                      placeholder="delegate@school.edu"
                      className="w-full bg-neutral-100 rounded-xl p-3 text-base font-medium outline-none focus:ring-2 focus:ring-[#1560BD]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={draftMember.phone}
                      onChange={(e) => setDraftMember({ ...draftMember, phone: e.target.value })}
                      placeholder="98765 43210"
                      className="w-full bg-neutral-100 rounded-xl p-3 text-base font-medium outline-none focus:ring-2 focus:ring-[#1560BD]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                      Class
                    </label>
                    <select
                      value={draftMember.classYear}
                      onChange={(e) => setDraftMember({ ...draftMember, classYear: e.target.value })}
                      className="w-full bg-neutral-100 rounded-xl p-3 text-base font-bold outline-none focus:ring-2 focus:ring-[#1560BD]"
                    >
                      {["6", "7", "8", "9", "10", "11", "12"].map((c) => (
                        <option key={c} value={c}>Class {c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                      Past MUNs Attended
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      value={draftMember.experienceMuns}
                      onChange={(e) =>
                        setDraftMember({
                          ...draftMember,
                          experienceMuns: e.target.value.replace(/\D/g, ""),
                        })
                      }
                      placeholder="0"
                      className="w-full bg-neutral-100 rounded-xl p-3 text-base font-bold outline-none focus:ring-2 focus:ring-[#1560BD]"
                    />
                  </div>
                </div>

                {/* 3 Committee Preferences */}
                {committees.length >= 3 && (
                  <div className="space-y-4 pt-2 border-t border-neutral-200">
                    {[1, 2, 3].map((rank) => {
                      const commKey = `pref${rank}Comm` as "pref1Comm" | "pref2Comm" | "pref3Comm";
                      const p1Key = `pref${rank}Port1` as "pref1Port1" | "pref2Port1" | "pref3Port1";
                      const p2Key = `pref${rank}Port2` as "pref1Port2" | "pref2Port2" | "pref3Port2";
                      const p3Key = `pref${rank}Port3` as "pref1Port3" | "pref2Port3" | "pref3Port3";
                      const commId = draftMember[commKey];
                      const otherComms = [1, 2, 3]
                        .filter((r) => r !== rank)
                        .map((r) => draftMember[`pref${r}Comm` as "pref1Comm" | "pref2Comm" | "pref3Comm"]);

                      return (
                        <div key={rank} className="bg-[#1560BD] text-white rounded-2xl p-4 space-y-2.5">
                          <div className="text-xs font-extrabold uppercase tracking-wider text-[#FFD23F]">
                            Preference {rank} *
                          </div>
                          <SearchableSelect
                            label="Committee"
                            options={committees
                              .filter((c) => !otherComms.includes(c.id))
                              .map((c) => ({ id: c.id, name: c.name }))}
                            value={committees.find((c) => c.id === commId)?.name || ""}
                            onSelect={(opt) =>
                              setDraftMember({
                                ...draftMember,
                                [commKey]: opt.id,
                                [p1Key]: "",
                                [p2Key]: "",
                                [p3Key]: "",
                              })
                            }
                          />
                          <SearchableSelect
                            label="1st Portfolio"
                            options={getPortOptions(commId, [draftMember[p2Key], draftMember[p3Key]])}
                            value={portfolios.find((p) => p.id === draftMember[p1Key])?.countryName || ""}
                            onSelect={(opt) => setDraftMember({ ...draftMember, [p1Key]: opt.id })}
                          />
                          <SearchableSelect
                            label="2nd Portfolio"
                            options={getPortOptions(commId, [draftMember[p1Key], draftMember[p3Key]])}
                            value={portfolios.find((p) => p.id === draftMember[p2Key])?.countryName || ""}
                            onSelect={(opt) => setDraftMember({ ...draftMember, [p2Key]: opt.id })}
                          />
                          <SearchableSelect
                            label="3rd Portfolio"
                            options={getPortOptions(commId, [draftMember[p1Key], draftMember[p2Key]])}
                            value={portfolios.find((p) => p.id === draftMember[p3Key])?.countryName || ""}
                            onSelect={(opt) => setDraftMember({ ...draftMember, [p3Key]: opt.id })}
                          />
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="space-y-2 pt-2">
                <Button onClick={handleSaveMember}>
                  Save delegate
                </Button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveModalIndex(null);
                    setDraftMember(null);
                  }}
                  className="w-full py-2.5 text-center font-bold text-neutral-500 hover:text-neutral-800 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
        </div>
      </div>
    </main>
  );
}
