"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import VipConversionModule from "@/components/VipConversionModule";

const STATE_MULTIPLIERS: Record<string, { name: string; hikePct: number; schoolFee: number }> = {
  CA: { name: "California (CA)", hikePct: 0.28, schoolFee: 65 },
  TX: { name: "Texas (TX)", hikePct: 0.22, schoolFee: 45 },
  FL: { name: "Florida (FL)", hikePct: 0.25, schoolFee: 50 },
  NY: { name: "New York (NY)", hikePct: 0.30, schoolFee: 75 },
  IL: { name: "Illinois (IL)", hikePct: 0.21, schoolFee: 55 },
  PA: { name: "Pennsylvania (PA)", hikePct: 0.24, schoolFee: 60 },
  OH: { name: "Ohio (OH)", hikePct: 0.20, schoolFee: 45 },
  GA: { name: "Georgia (GA)", hikePct: 0.23, schoolFee: 50 },
  NC: { name: "North Carolina (NC)", hikePct: 0.45, schoolFee: 65 },
  VA: { name: "Virginia (VA)", hikePct: 0.27, schoolFee: 60 },
};

export default function HeroQuickEstimator() {
  const [stateCode, setStateCode] = useState("CA");
  const [baseFine, setBaseFine] = useState(238);
  const [mphOver, setMphOver] = useState(14);
  const [copied, setCopied] = useState(false);

  const est = useMemo(() => {
    const st = STATE_MULTIPLIERS[stateCode] || STATE_MULTIPLIERS.CA;
    const annualPremium = 2150;
    const speedFactor = mphOver >= 20 ? 1.35 : mphOver >= 15 ? 1.15 : 1.0;
    const hike3Yr = Math.round(annualPremium * st.hikePct * speedFactor * 3);
    const payTotal = baseFine + hike3Yr;
    const schoolTotal = baseFine + st.schoolFee;
    const contestTotal = 49; // Written declaration / DIY brief
    const maxVal = Math.max(payTotal, schoolTotal, contestTotal, 1);
    return {
      stateName: st.name,
      schoolFee: st.schoolFee,
      payTotal,
      schoolTotal,
      contestTotal,
      hike3Yr,
      maxVal,
    };
  }, [stateCode, baseFine, mphOver]);

  const handleCopyEmbed = () => {
    const barScale = 220 / est.maxVal;
    const payBaseW = Math.max(8, Math.round(baseFine * barScale));
    const payHikeW = Math.max(8, Math.round(est.hike3Yr * barScale));
    const schoolBaseW = Math.max(8, Math.round(baseFine * barScale));
    const schoolFeeW = Math.max(6, Math.round(est.schoolFee * barScale));
    const contestW = Math.max(8, Math.round(est.contestTotal * barScale));

    const html = `<figure style="margin:0;padding:16px;background:#0f172a;color:#f8fafc;border-radius:12px;font-family:system-ui,-apple-system,sans-serif;max-width:520px;">
  <svg viewBox="0 0 440 145" width="100%" role="img" aria-label="3-Year Ticket Cost Stacked Bar: Base Fine $${baseFine} vs 3-Year Insurance Hike $${est.hike3Yr} vs Traffic School $${est.schoolTotal}">
    <title>3-Year True Cost Breakdown (${est.stateName}, +${mphOver} MPH)</title>
    <text x="0" y="14" fill="#94a3b8" font-size="10" font-weight="600">STACKED 3-YEAR EXPOSURE (${est.stateName.toUpperCase()})</text>
    <text x="0" y="38" fill="#f8fafc" font-size="11" font-weight="600">Pay Fine</text>
    <rect x="120" y="27" width="${payBaseW}" height="18" rx="3" fill="#f59e0b"/>
    <rect x="${120 + payBaseW}" y="27" width="${payHikeW}" height="18" rx="3" fill="#ef4444"/>
    <text x="${126 + payBaseW + payHikeW}" y="40" fill="#fca5a5" font-size="11" font-weight="700">$${est.payTotal.toLocaleString()}</text>
    <text x="0" y="72" fill="#f8fafc" font-size="11" font-weight="600">Traffic School</text>
    <rect x="120" y="61" width="${schoolBaseW}" height="18" rx="3" fill="#f59e0b"/>
    <rect x="${120 + schoolBaseW}" y="61" width="${schoolFeeW}" height="18" rx="3" fill="#38bdf8"/>
    <text x="${126 + schoolBaseW + schoolFeeW}" y="74" fill="#7dd3fc" font-size="11" font-weight="700">$${est.schoolTotal.toLocaleString()}</text>
    <text x="0" y="106" fill="#f8fafc" font-size="11" font-weight="600">Contest (Brief)</text>
    <rect x="120" y="95" width="${contestW}" height="18" rx="3" fill="#10b981"/>
    <text x="${126 + contestW}" y="108" fill="#6ee7b7" font-size="11" font-weight="700">$${est.contestTotal.toLocaleString()}</text>
  </svg>
  <figcaption style="margin-top:8px;font-size:12px;color:#cbd5e1;">Source: <a href="https://ticketfig.com/" style="color:#fcd34d;text-decoration:underline;">TicketFig 3-Year True Cost Estimator</a></figcaption>
</figure>`;

    navigator.clipboard?.writeText(html).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="bg-slate-900/90 border border-slate-700/80 rounded-2xl p-4 sm:p-5 text-slate-100 shadow-xl">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold">
          3-Year True Cost Quick Estimator
        </span>
        <Link
          href="/calculators/speeding-ticket-insurance-cost/"
          className="text-xs text-amber-300 hover:underline font-semibold"
        >
          Full 51-State Audit →
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 mb-4">
        <label className="block text-xs sm:col-span-6">
          <span className="text-slate-400 block mb-1">State</span>
          <select
            value={stateCode}
            onChange={(e) => setStateCode(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-2 text-xs text-white"
          >
            {Object.entries(STATE_MULTIPLIERS).map(([code, info]) => (
              <option key={code} value={code}>
                {info.name}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-xs sm:col-span-3">
          <span className="text-slate-400 block mb-1">Base Fine ($)</span>
          <input
            type="number"
            min={50}
            max={2500}
            value={baseFine}
            onChange={(e) => setBaseFine(Math.max(0, Number(e.target.value) || 0))}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-2 text-xs text-white"
          />
        </label>

        <label className="block text-xs sm:col-span-3">
          <span className="text-slate-400 block mb-1">MPH Over Limit</span>
          <input
            type="number"
            min={1}
            max={60}
            value={mphOver}
            onChange={(e) => setMphOver(Math.max(1, Number(e.target.value) || 1))}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-2 text-xs text-white"
          />
        </label>
      </div>

      {(() => {
        const barScale = 220 / est.maxVal;
        const payBaseW = Math.max(8, Math.round(baseFine * barScale));
        const payHikeW = Math.max(8, Math.round(est.hike3Yr * barScale));
        const schoolBaseW = Math.max(8, Math.round(baseFine * barScale));
        const schoolFeeW = Math.max(6, Math.round(est.schoolFee * barScale));
        const contestW = Math.max(8, Math.round(est.contestTotal * barScale));

        return (
          <svg
            viewBox="0 0 440 145"
            className="w-full h-auto"
            role="img"
            aria-label={`Stacked Bar Chart: Base Fine $${baseFine} vs. 3-Year Insurance Hike $${est.hike3Yr} vs. Traffic School Total $${est.schoolTotal}`}
          >
            <title>
              3-Year True Cost Stacked Bar: Pay Fine (${est.payTotal.toLocaleString()}) vs. Traffic School (${est.schoolTotal.toLocaleString()}) vs. Contest (${est.contestTotal.toLocaleString()})
            </title>

            {/* Legend */}
            <rect x="0" y="2" width="10" height="10" rx="2" fill="#f59e0b" />
            <text x="14" y="11" fill="#e2e8f0" fontSize="10" fontWeight="600">
              Base Fine (${baseFine})
            </text>
            <rect x="120" y="2" width="10" height="10" rx="2" fill="#ef4444" />
            <text x="134" y="11" fill="#e2e8f0" fontSize="10" fontWeight="600">
              3-Yr Hike (${est.hike3Yr.toLocaleString()})
            </text>
            <rect x="260" y="2" width="10" height="10" rx="2" fill="#38bdf8" />
            <text x="274" y="11" fill="#e2e8f0" fontSize="10" fontWeight="600">
              School Fee (${est.schoolFee})
            </text>

            {/* Row 1: Pay Fine (Stacked: Base Fine + 3-Yr Hike) */}
            <text x="0" y="42" fill="#f8fafc" fontSize="11" fontWeight="600">
              Pay Fine + Hike
            </text>
            <rect x="120" y="30" width={payBaseW} height="18" rx="3" fill="#f59e0b" />
            <rect x={120 + payBaseW} y="30" width={payHikeW} height="18" rx="3" fill="#ef4444" />
            <text
              x={126 + payBaseW + payHikeW}
              y="43"
              fill="#fca5a5"
              fontSize="11"
              fontWeight="700"
            >
              ${est.payTotal.toLocaleString()}
            </text>

            {/* Row 2: Traffic School (Stacked: Base Fine + School Fee) */}
            <text x="0" y="76" fill="#f8fafc" fontSize="11" fontWeight="600">
              Traffic School
            </text>
            <rect x="120" y="64" width={schoolBaseW} height="18" rx="3" fill="#f59e0b" />
            <rect x={120 + schoolBaseW} y="64" width={schoolFeeW} height="18" rx="3" fill="#38bdf8" />
            <text
              x={126 + schoolBaseW + schoolFeeW}
              y="77"
              fill="#7dd3fc"
              fontSize="11"
              fontWeight="700"
            >
              ${est.schoolTotal.toLocaleString()}
            </text>

            {/* Row 3: Contest (Written Brief) */}
            <text x="0" y="110" fill="#f8fafc" fontSize="11" fontWeight="600">
              Contest (Brief)
            </text>
            <rect x="120" y="98" width={contestW} height="18" rx="3" fill="#10b981" />
            <text
              x={126 + contestW}
              y="111"
              fill="#6ee7b7"
              fontSize="11"
              fontWeight="700"
            >
              ${est.contestTotal.toLocaleString()}
            </text>

            <text x="0" y="137" fill="#94a3b8" fontSize="9.5">
              Source: TicketFig 3-Year True Cost Estimator • {est.stateName} (+{mphOver} MPH)
            </text>
          </svg>
        );
      })()}

      <div className="mt-3 pt-2.5 border-t border-slate-800 flex items-center justify-between gap-2">
        <span className="text-[11px] text-slate-400">
          36-mo insurance surcharge vs. masking
        </span>
        <button
          type="button"
          onClick={handleCopyEmbed}
          className="px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-600 text-[11px] font-semibold text-amber-300 transition shrink-0 cursor-pointer"
        >
          {copied ? "✓ Copied Embed HTML" : "Copy Embed Code (Free with Attribution)"}
        </button>
      </div>
      <VipConversionModule
        stateName={est.stateName}
        mphOver={mphOver}
        insuranceHike3Yr={est.insuranceHike3Yr}
        totalTrueCost3Yr={est.payTotal}
      />
    </div>
  );
}
