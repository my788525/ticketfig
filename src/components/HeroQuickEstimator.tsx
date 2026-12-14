"use client";

import { useState, useMemo } from "react";
import Link from "next/link";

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

  const est = useMemo(() => {
    const st = STATE_MULTIPLIERS[stateCode] || STATE_MULTIPLIERS.CA;
    const annualPremium = 2150;
    const speedFactor = mphOver >= 20 ? 1.35 : mphOver >= 15 ? 1.15 : 1.0;
    const hike3Yr = Math.round(annualPremium * st.hikePct * speedFactor * 3);
    const payTotal = baseFine + hike3Yr;
    const schoolTotal = baseFine + st.schoolFee;
    const contestTotal = 49; // Written declaration / DIY brief
    const maxVal = Math.max(payTotal, schoolTotal, contestTotal, 1);
    return { payTotal, schoolTotal, contestTotal, hike3Yr, maxVal };
  }, [stateCode, baseFine, mphOver]);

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

      <svg
        viewBox="0 0 420 110"
        className="w-full h-auto"
        role="img"
        aria-label="Pay Fine vs. Traffic School vs. Contest 3-Year Total Cost Comparison"
      >
        {/* Pay Fine */}
        <text x="0" y="18" fill="#cbd5e1" fontSize="11" fontWeight="600">
          Pay Fine + 3-Yr Hike
        </text>
        <rect
          x="135"
          y="7"
          width={Math.max(12, Math.round((est.payTotal / est.maxVal) * 210))}
          height="16"
          rx="4"
          fill="#ef4444"
        />
        <text
          x={142 + Math.max(12, Math.round((est.payTotal / est.maxVal) * 210))}
          y="19"
          fill="#fca5a5"
          fontSize="11"
          fontWeight="700"
        >
          ${est.payTotal.toLocaleString()}
        </text>

        {/* Traffic School */}
        <text x="0" y="54" fill="#cbd5e1" fontSize="11" fontWeight="600">
          Traffic School (Mask)
        </text>
        <rect
          x="135"
          y="43"
          width={Math.max(12, Math.round((est.schoolTotal / est.maxVal) * 210))}
          height="16"
          rx="4"
          fill="#f59e0b"
        />
        <text
          x={142 + Math.max(12, Math.round((est.schoolTotal / est.maxVal) * 210))}
          y="55"
          fill="#fcd34d"
          fontSize="11"
          fontWeight="700"
        >
          ${est.schoolTotal.toLocaleString()}
        </text>

        {/* Contest */}
        <text x="0" y="90" fill="#cbd5e1" fontSize="11" fontWeight="600">
          Contest (Written Brief)
        </text>
        <rect
          x="135"
          y="79"
          width={Math.max(12, Math.round((est.contestTotal / est.maxVal) * 210))}
          height="16"
          rx="4"
          fill="#10b981"
        />
        <text
          x={142 + Math.max(12, Math.round((est.contestTotal / est.maxVal) * 210))}
          y="91"
          fill="#6ee7b7"
          fontSize="11"
          fontWeight="700"
        >
          ${est.contestTotal.toLocaleString()}
        </text>
      </svg>
    </div>
  );
}
