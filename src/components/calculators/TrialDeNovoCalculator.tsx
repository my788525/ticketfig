"use client";

import React, { useMemo, useState } from "react";
import ToolPaywallDossier from "@/components/ToolPaywallDossier";

function formatDate(d: Date) {
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function TrialDeNovoCalculator() {
  const [mailingDateStr, setMailingDateStr] = useState<string>(() => {
    const d = new Date(Date.now() - 7 * 86400000);
    return d.toISOString().slice(0, 10);
  });
  const [county, setCounty] = useState("Los Angeles County Superior Court");
  const [citationNo, setCitationNo] = useState("CA-984210-B");
  const [isCdl, setIsCdl] = useState(false);
  const [priorSchool18Mo, setPriorSchool18Mo] = useState(false);
  const [copiedScript, setCopiedScript] = useState(false);

  const deadlineInfo = useMemo(() => {
    if (!mailingDateStr) return null;
    const [y, m, day] = mailingDateStr.split("-").map(Number);
    const mailed = new Date(y, m - 1, day);
    const rawDeadline = new Date(mailed.getTime() + 20 * 86400000);
    const rolledDeadline = new Date(rawDeadline.getTime());
    let rolledNote = false;
    if (rolledDeadline.getDay() === 6) {
      rolledDeadline.setDate(rolledDeadline.getDate() + 2);
      rolledNote = true;
    } else if (rolledDeadline.getDay() === 0) {
      rolledDeadline.setDate(rolledDeadline.getDate() + 1);
      rolledNote = true;
    }

    const now = new Date();
    const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const daysRemaining = Math.ceil((rolledDeadline.getTime() - todayMidnight.getTime()) / 86400000);

    return {
      mailed,
      rawDeadline,
      rolledDeadline,
      rolledNote,
      daysRemaining,
    };
  }, [mailingDateStr]);

  const trafficSchoolEligible = !isCdl && !priorSchool18Mo;

  const judgeScript = useMemo(() => {
    return `Your Honor, regarding Citation ${citationNo} in ${county}:

I timely filed a Trial by Written Declaration under CVC § 40902 and now appear for a Trial de Novo under CVC § 40902(d).

I respectfully wish to withdraw my not-guilty plea and enter a plea of guilty / no contest, and I respectfully request the Court's permission to attend Traffic Violator School pursuant to CVC § 42005 to keep this 1-point infraction confidential from my DMV record.

I have not attended traffic school within the past 18 months, I hold a standard non-commercial driver's license, and my bail is already posted with the Clerk. Thank you, Your Honor.`;
  }, [citationNo, county]);

  const handleCopyScript = () => {
    navigator.clipboard.writeText(judgeScript).then(() => {
      setCopiedScript(true);
      setTimeout(() => setCopiedScript(false), 2000);
    });
  };

  return (
    <div className="space-y-8">
      {/* Module 1: 20-Day Trial de Novo Deadline Calculator */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="space-y-1">
          <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-blue-100 text-blue-900">
            CVC § 40902(d) · Form TR-220 Statutory Clock
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f2747]">
            20-Day Trial de Novo Filing Deadline Calculator
          </h2>
          <p className="text-sm text-slate-600">
            Enter the <strong>Date of Mailing</strong> printed on your Form TR-215 (Notice of Decision). Under{" "}
            <strong>Cal. Veh. Code § 40902(d)</strong> and <strong>Cal. Rules of Court, Rule 4.210(b)(7)</strong>,
            your Form TR-220 request for a new trial must be filed within <strong>20 calendar days</strong> of mailing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
          <div className="space-y-2">
            <label htmlFor="tr215-date" className="block text-xs font-bold uppercase tracking-wider text-slate-600">
              Form TR-215 Decision Mailing Date
            </label>
            <input
              id="tr215-date"
              type="date"
              value={mailingDateStr}
              onChange={(e) => setMailingDateStr(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold text-slate-900"
            />
            <p className="text-xs text-slate-500">
              Check the clerk&apos;s certificate of mailing at the bottom of your TR-215 decision notice.
            </p>
          </div>

          {deadlineInfo && (
            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
                <div className="text-[11px] font-bold uppercase text-amber-800">
                  Exact Form TR-220 Filing Deadline
                </div>
                <div className="text-lg font-extrabold text-amber-950 mt-1">
                  {formatDate(deadlineInfo.rolledDeadline)}
                </div>
                <div className="text-xs text-amber-900 mt-1">
                  {deadlineInfo.rolledNote
                    ? "20th day fell on a weekend — rolled to next court day (CCP § 12a)."
                    : "20 calendar days from TR-215 mailing date (strict deadline)."}
                </div>
              </div>

              <div
                className={`p-4 rounded-xl border ${
                  deadlineInfo.daysRemaining >= 0
                    ? "bg-emerald-50 border-emerald-200"
                    : "bg-rose-50 border-rose-200"
                }`}
              >
                <div
                  className={`text-[11px] font-bold uppercase ${
                    deadlineInfo.daysRemaining >= 0 ? "text-emerald-800" : "text-rose-800"
                  }`}
                >
                  Filing Window Status
                </div>
                <div
                  className={`text-lg font-extrabold mt-1 ${
                    deadlineInfo.daysRemaining >= 0 ? "text-emerald-950" : "text-rose-950"
                  }`}
                >
                  {deadlineInfo.daysRemaining >= 0
                    ? `${deadlineInfo.daysRemaining} day(s) remaining`
                    : `${Math.abs(deadlineInfo.daysRemaining)} day(s) past deadline`}
                </div>
                <div
                  className={`text-xs mt-1 ${
                    deadlineInfo.daysRemaining >= 0 ? "text-emerald-900" : "text-rose-900"
                  }`}
                >
                  {deadlineInfo.daysRemaining >= 0
                    ? "File Form TR-220 in person or by certified mail before clerk cutoff."
                    : "Past 20 days: clerk will normally reject TR-220 unless a judicial motion for relief is granted."}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Clean-Slate Reset & Officer No-Show Mechanics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <div className="text-xs font-extrabold text-[#0f2747] uppercase">1. Clean-Slate Reset</div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Filing Form TR-220 is <strong>not</strong> an appeal of error—it completely vacates the
              written-declaration guilty verdict and grants a brand-new trial from scratch.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <div className="text-xs font-extrabold text-[#0f2747] uppercase">2. Officer Must Appear Live</div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Unlike paper TR-205 declarations, a Trial de Novo requires the citing officer to appear
              in court and testify live. If the officer fails to appear, the case is routinely dismissed.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <div className="text-xs font-extrabold text-[#0f2747] uppercase">3. Bail Already Posted</div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Your bail posted with the original TR-205 carries over to the Trial de Novo—you do not
              pay a second fine just to request Form TR-220.
            </p>
          </div>
        </div>
      </div>

      {/* Module 2: Traffic School Rescue Eligibility & Polite Judge Request Script */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-emerald-100 text-emerald-900 mb-1">
              Traffic School Rescue · CVC § 42005
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f2747]">
              Polite Judge Request for Traffic School (If Not Contesting Further)
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              If the officer appears at your Trial de Novo (or you prefer to resolve the ticket cleanly without
              risking a 1-point DMV/insurance hike), you can ask the judge for Traffic Violator School.
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyScript}
            className="px-4 py-2.5 rounded-xl bg-[#0f2747] hover:bg-slate-800 text-white text-xs font-extrabold cursor-pointer transition"
          >
            {copiedScript ? "✓ Copied Judge Script" : "Copy Judge Request Script"}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="tdn-county" className="block text-xs font-bold text-slate-600 mb-1">
              Superior Court / County
            </label>
            <input
              id="tdn-county"
              type="text"
              value={county}
              onChange={(e) => setCounty(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label htmlFor="tdn-citation" className="block text-xs font-bold text-slate-600 mb-1">
              Citation / Case Number
            </label>
            <input
              id="tdn-citation"
              type="text"
              value={citationNo}
              onChange={(e) => setCitationNo(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-5 pt-1">
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={isCdl}
              onChange={(e) => setIsCdl(e.target.checked)}
              className="w-4 h-4"
            />
            Commercial Driver&apos;s License (CDL) holder
          </label>
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={priorSchool18Mo}
              onChange={(e) => setPriorSchool18Mo(e.target.checked)}
              className="w-4 h-4"
            />
            Attended traffic school within the last 18 months
          </label>
        </div>

        {!trafficSchoolEligible && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-900">
            <strong>Traffic School Ineligible:</strong>{" "}
            {isCdl
              ? "Federal/California law bars CDL holders from masking violations via traffic school."
              : "CVC § 42005 generally limits confidential traffic school to once every 18 months (from violation date to violation date)."}
          </div>
        )}

        <pre className="p-5 rounded-xl bg-slate-900 text-slate-100 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap font-sans overflow-x-auto">
          {judgeScript}
        </pre>

        {/* Neutral Attorney Note */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
          <strong>Neutral Legal Note:</strong> This calculator provides procedural information for standard
          1-point California infractions. If you hold a <strong>Commercial Driver&apos;s License (CDL)</strong>,
          face a <strong>2-point violation</strong> (e.g., 100+ mph or reckless driving), or risk an imminent
          DMV negligent-operator suspension, consider consulting a licensed California traffic attorney before
          entering any plea.
        </div>
      </div>

      <ToolPaywallDossier
        badge="2026 CA TR-220 Trial de Novo Rescue Pack"
        title="CA TR-220 Trial de Novo & Traffic School Rescue Pack (2026)"
        desc="4-file instant download (.PDF + .DOCX + .XLSX + .TXT): Trial de Novo & Officer No-Show Playbook, TR-220 Filing Guide & Traffic School Judge Script, 20-Day Deadline & 3-Yr Insurance ROI Auditor, and 3-Step Mobile Court Clerk Checklist."
        price="$14.90"
        pid="pdt_0Nt8gv0eyY8TRBh5rzU6Z"
        features={[
          "00_START_HERE_TRIAL_DE_NOVO_&_OFFICER_NO_SHOW_PLAYBOOK.pdf",
          "01_TR220_Filing_Guide_&_Traffic_School_Judge_Script.docx",
          "02_20Day_Deadline_&_3Yr_Insurance_ROI_Auditor.xlsx",
          "03_3Step_Mobile_Court_Clerk_Checklist.txt",
        ]}
      />
    </div>
  );
}
