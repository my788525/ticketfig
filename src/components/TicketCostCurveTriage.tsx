"use client";

import { useState } from "react";
import Link from "next/link";

const FINES = [150, 250, 400] as const;
const TIERS = [
  { label: "18% Tier", rate: 0.18 },
  { label: "24% Tier", rate: 0.24 },
  { label: "32% Tier", rate: 0.32 },
] as const;

const BASE_ANNUAL_PREMIUM = 2600;
const TRAFFIC_SCHOOL_FEE = 75;
const MONTHS = [0, 6, 12, 18, 24, 30, 36] as const;

interface TriageFlag {
  id: string;
  label: string;
  detail: string;
  tag: string;
}

const TRIAGE_FLAGS: TriageFlag[] = [
  {
    id: "speed-camera",
    label: "Speed Camera vs. Officer Stop",
    detail:
      "Automated camera notices (CA AB 645, NY VTL § 1180-b, FL § 316.1896) are usually 0-point civil penalties with $0 insurance hike.",
    tag: "0-Point Check",
  },
  {
    id: "work-zone-signage",
    label: "Missing Work-Zone Signage",
    detail:
      "Missing, obscured, or non-compliant speed-limit / work-zone signs undermine statutory notice and enhanced fine validity.",
    tag: "Dismissal Ground",
  },
  {
    id: "radar-calibration",
    label: "Radar/LiDAR Calibration Request Eligible",
    detail:
      "Informal discovery for tuning-fork logs and Engineering & Traffic Surveys (e.g., CA CVC § 40802) challenges speed foundation.",
    tag: "Discovery Lever",
  },
  {
    id: "first-in-18mo",
    label: "First Violation in 18 Months",
    detail:
      "Unlocks confidential traffic school point-masking (CA CVC § 42005) or deferred adjudication as a zero-point fallback.",
    tag: "Masking Safety Net",
  },
  {
    id: "ca-tr205",
    label: "CA TR-205 Written Declaration Eligible",
    detail:
      "Mail-in contest (CVC § 40902) carries $0 attorney cost and preserves Trial de Novo (TR-220) plus traffic school eligibility.",
    tag: "Mail-In Contest",
  },
];

function fmtUsd(n: number): string {
  return `$${Math.round(n).toLocaleString("en-US")}`;
}

export default function TicketCostCurveTriage() {
  const [fine, setFine] = useState<(typeof FINES)[number]>(250);
  const [tierRate, setTierRate] = useState<number>(0.24);
  const [checkedFlags, setCheckedFlags] = useState<Record<string, boolean>>({
    "radar-calibration": true,
    "first-in-18mo": true,
  });

  function toggleFlag(id: string) {
    setCheckedFlags((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  const annualSurcharge = BASE_ANNUAL_PREMIUM * tierRate;
  const payOnlinePoints = MONTHS.map((m) => fine + (annualSurcharge * m) / 12);
  const trafficSchoolCost = fine + TRAFFIC_SCHOOL_FEE;
  const trafficSchoolPoints = MONTHS.map(() => trafficSchoolCost);
  const dismissalPoints = MONTHS.map(() => 0);

  const payOnline36 = payOnlinePoints[payOnlinePoints.length - 1];
  const savingsVsPay = payOnline36 - trafficSchoolCost;

  // SVG chart geometry
  const W = 640;
  const H = 260;
  const PAD = { top: 24, right: 92, bottom: 34, left: 56 };
  const plotW = W - PAD.left - PAD.right;
  const plotH = H - PAD.top - PAD.bottom;
  const maxY = Math.max(3000, Math.ceil((payOnline36 + 200) / 500) * 500);

  const xFor = (m: number) => PAD.left + (m / 36) * plotW;
  const yFor = (val: number) => PAD.top + plotH - (val / maxY) * plotH;

  const toPolyline = (vals: number[]) =>
    vals.map((v, i) => `${xFor(MONTHS[i]).toFixed(1)},${yFor(v).toFixed(1)}`).join(" ");

  const yTicks = [0, Math.round(maxY / 3 / 100) * 100, Math.round((maxY * 2) / 3 / 100) * 100, maxY];

  const activeCount = TRIAGE_FLAGS.filter((f) => checkedFlags[f.id]).length;
  const hasCamera = Boolean(checkedFlags["speed-camera"]);

  let triageHeadline = "Select any flags above to see your recommended defense path.";
  if (hasCamera && activeCount === 1) {
    triageHeadline =
      "Civil camera notice flagged: confirm 0-point statutory status before paying — you may owe $0 in insurance surcharges.";
  } else if (activeCount >= 3) {
    triageHeadline = `High contest leverage (${activeCount}/5 flags): file a written declaration + calibration discovery before touching Pay Now.`;
  } else if (activeCount >= 1) {
    triageHeadline = `${activeCount}/5 defense flag${activeCount > 1 ? "s" : ""} active: avoid an online guilty plea and compare your 36-month ROI below.`;
  }

  return (
    <section
      id="cost-curve-triage"
      aria-label="36-Month Insurance Cost Curve and Citation Defense Triage"
      className="bg-white border-2 border-[#0f2747] rounded-2xl p-5 sm:p-6 shadow-sm space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-200 pb-4">
        <div>
          <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#c8a24a]">
            Interactive 36-Month Surcharge Curve &amp; Defense Triage
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold text-[#0f2747]">
            What Clicking &ldquo;Pay Now&rdquo; Actually Costs Over 36 Months
          </h2>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-800 self-start sm:self-auto">
          <span>36-Mo Guilty Plea Total:</span>
          <span className="text-sm font-extrabold">{fmtUsd(payOnline36)}</span>
        </div>
      </div>

      {/* #4 Interactive 36-Month Insurance Surcharge SVG Chart */}
      <div className="space-y-4">
        {/* Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Citation Fine Amount
            </div>
            <div className="flex flex-wrap gap-2">
              {FINES.map((f) => {
                const active = fine === f;
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFine(f)}
                    aria-pressed={active}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                      active
                        ? "bg-[#0f2747] text-white shadow-xs"
                        : "bg-white text-[#0f2747] border border-slate-300 hover:bg-slate-100"
                    }`}
                  >
                    ${f} Fine
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Point Surcharge Tier (on ${BASE_ANNUAL_PREMIUM.toLocaleString("en-US")}/yr Policy)
            </div>
            <div className="flex flex-wrap gap-2">
              {TIERS.map((t) => {
                const active = tierRate === t.rate;
                return (
                  <button
                    key={t.rate}
                    type="button"
                    onClick={() => setTierRate(t.rate)}
                    aria-pressed={active}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                      active
                        ? "bg-[#0f2747] text-white shadow-xs"
                        : "bg-white text-[#0f2747] border border-slate-300 hover:bg-slate-100"
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* SVG Chart */}
        <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-3 sm:p-4">
          <div className="w-full overflow-x-auto">
            <svg
              viewBox={`0 0 ${W} ${H}`}
              role="img"
              aria-label={`36-month cumulative cost comparison: Pay Online ${fmtUsd(payOnline36)}, Traffic School ${fmtUsd(trafficSchoolCost)}, Written Declaration Dismissal $0`}
              className="w-full h-auto min-w-[460px]"
            >
              {/* Horizontal grid lines */}
              {yTicks.map((tick) => {
                const y = yFor(tick);
                return (
                  <g key={tick}>
                    <line
                      x1={PAD.left}
                      y1={y}
                      x2={W - PAD.right}
                      y2={y}
                      stroke="#e2e8f0"
                      strokeDasharray={tick === 0 ? undefined : "4 4"}
                    />
                    <text
                      x={PAD.left - 8}
                      y={y + 4}
                      textAnchor="end"
                      fontSize="11"
                      fill="#64748b"
                      fontWeight="600"
                    >
                      {fmtUsd(tick)}
                    </text>
                  </g>
                );
              })}

              {/* X-axis labels */}
              {[0, 12, 24, 36].map((m) => (
                <text
                  key={m}
                  x={xFor(m)}
                  y={H - 10}
                  textAnchor="middle"
                  fontSize="11"
                  fill="#64748b"
                  fontWeight="600"
                >
                  Mo {m}
                </text>
              ))}

              {/* Curve 1: Pay Online (Guilty Plea) */}
              <polyline
                fill="none"
                stroke="#e11d48"
                strokeWidth="3"
                strokeLinejoin="round"
                points={toPolyline(payOnlinePoints)}
              />
              {[0, 2, 4, 6].map((idx) => (
                <circle
                  key={`pay-${idx}`}
                  cx={xFor(MONTHS[idx])}
                  cy={yFor(payOnlinePoints[idx])}
                  r="4"
                  fill="#e11d48"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
              ))}
              <text
                x={xFor(36) + 8}
                y={yFor(payOnline36) + 4}
                fontSize="11"
                fontWeight="700"
                fill="#be123c"
              >
                {fmtUsd(payOnline36)} Pay
              </text>

              {/* Curve 2: Traffic School / Deferral */}
              <polyline
                fill="none"
                stroke="#d97706"
                strokeWidth="2.5"
                strokeDasharray="6 4"
                points={toPolyline(trafficSchoolPoints)}
              />
              <circle
                cx={xFor(36)}
                cy={yFor(trafficSchoolCost)}
                r="3.5"
                fill="#d97706"
                stroke="#ffffff"
                strokeWidth="1.5"
              />
              <text
                x={xFor(36) + 8}
                y={yFor(trafficSchoolCost) + 3}
                fontSize="11"
                fontWeight="700"
                fill="#b45309"
              >
                {fmtUsd(trafficSchoolCost)} School
              </text>

              {/* Curve 3: Trial by Declaration Dismissal */}
              <polyline
                fill="none"
                stroke="#059669"
                strokeWidth="2.5"
                points={toPolyline(dismissalPoints)}
              />
              <circle
                cx={xFor(36)}
                cy={yFor(0)}
                r="3.5"
                fill="#059669"
                stroke="#ffffff"
                strokeWidth="1.5"
              />
              <text
                x={xFor(36) + 8}
                y={yFor(0) + 4}
                fontSize="11"
                fontWeight="700"
                fill="#047857"
              >
                $0 Dismissed
              </text>
            </svg>
          </div>

          {/* Legend & Delta Summary */}
          <div className="mt-3 pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5 font-semibold text-rose-700">
                <span className="w-3 h-0.5 bg-rose-600 inline-block" />
                Pay Online (Guilty Plea)
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-amber-700">
                <span className="w-3 h-0.5 bg-amber-600 inline-block" />
                Traffic School / Deferral (+${TRAFFIC_SCHOOL_FEE} fee)
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                <span className="w-3 h-0.5 bg-emerald-600 inline-block" />
                Written Declaration Dismissal ($0)
              </span>
            </div>
            <div className="font-bold text-[#0f2747]">
              Masking / Dismissal Saves:{" "}
              <span className="text-emerald-700">
                {fmtUsd(savingsVsPay)} – {fmtUsd(payOnline36)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* #2 Citation Defense Triage Checklist */}
      <div className="space-y-3 pt-2 border-t border-slate-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#c8a24a]">
              Citation Defense Triage Checklist
            </div>
            <h3 className="text-base font-bold text-[#0f2747]">
              Check Any Defense Flags on Your Ticket ({activeCount}/5 Selected)
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5">
          {TRIAGE_FLAGS.map((flag) => {
            const checked = Boolean(checkedFlags[flag.id]);
            return (
              <button
                key={flag.id}
                type="button"
                onClick={() => toggleFlag(flag.id)}
                aria-pressed={checked}
                className={`w-full text-left p-3.5 rounded-xl border transition flex items-start gap-3 cursor-pointer ${
                  checked
                    ? "bg-emerald-50/70 border-emerald-500 shadow-xs"
                    : "bg-slate-50 border-slate-200 hover:border-slate-300"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center text-xs font-extrabold shrink-0 border ${
                    checked
                      ? "bg-emerald-600 border-emerald-600 text-white"
                      : "bg-white border-slate-300 text-transparent"
                  }`}
                >
                  ✓
                </span>
                <span className="flex-1 space-y-0.5">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-[#0f2747]">{flag.label}</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide bg-white border border-slate-200 text-slate-600">
                      {flag.tag}
                    </span>
                  </span>
                  <span className="block text-xs text-slate-600 leading-relaxed">
                    {flag.detail}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Triage Verdict + Direct Funnel CTAs */}
        <div className="bg-slate-900 text-white rounded-xl p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
            <strong className="text-[#c8a24a]">Triage Verdict:</strong> {triageHeadline}
          </p>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link
              href="/calculators/fight-vs-pay-roi/"
              className="px-4 py-2.5 rounded-xl bg-[#c8a24a] hover:bg-amber-400 text-[#0f2747] text-xs font-extrabold transition whitespace-nowrap"
            >
              Model Fight vs. Pay ROI →
            </Link>
            <Link
              href="/toolkits/"
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold transition whitespace-nowrap"
            >
              Get Defense Toolkits →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
