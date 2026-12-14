"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { TICKET_STATUTES_2026 } from "@/data/ticket_statutes_2026";

export default function ResearchIndexTable() {
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<"name" | "minorHike" | "majorHike" | "lookback">("majorHike");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = TICKET_STATUTES_2026.filter(
      (s) =>
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.abbr.toLowerCase().includes(q) ||
        s.pointSystemName.toLowerCase().includes(q)
    );
    return [...filtered].sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "minorHike") return b.minorHikePct - a.minorHikePct;
      if (sortBy === "lookback") return b.lookbackMonths - a.lookbackMonths;
      return b.majorHikePct - a.majorHikePct;
    });
  }, [query, sortBy]);

  const downloadCsv = () => {
    const headers = [
      "State",
      "Abbr",
      "Minor_Hike_Pct",
      "Major_Hike_Pct",
      "Lookback_Months",
      "Minor_Points",
      "Major_Points",
      "Traffic_School_Eligible",
      "Written_Declaration_Available",
      "3Yr_Est_Surcharge_on_2400_Premium_Minor",
      "3Yr_Est_Surcharge_on_2400_Premium_Major",
    ];
    const lines = TICKET_STATUTES_2026.map((s) => {
      const yrs = Math.round(s.lookbackMonths / 12);
      const minor3Yr = Math.round((2400 * s.minorHikePct) / 100) * yrs;
      const major3Yr = Math.round((2400 * s.majorHikePct) / 100) * yrs;
      return [
        `"${s.name}"`,
        s.abbr,
        s.minorHikePct,
        s.majorHikePct,
        s.lookbackMonths,
        s.minorPoints,
        s.majorPoints,
        s.trafficSchoolEligible ? "Yes" : "No",
        s.writtenDeclarationAvailable ? "Yes" : "No",
        minor3Yr,
        major3Yr,
      ].join(",");
    });
    const csv = [headers.join(","), ...lines].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "2026-50-state-speeding-ticket-insurance-hike-index.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by state (e.g. CA, NC, NY)..."
            className="px-3 py-2 text-sm border border-slate-300 rounded-lg w-60 focus:outline-none focus:ring-2 focus:ring-[#0f2747]"
          />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
          >
            <option value="majorHike">Sort: Major Hike % (High → Low)</option>
            <option value="minorHike">Sort: Minor Hike % (High → Low)</option>
            <option value="lookback">Sort: Lookback Window</option>
            <option value="name">Sort: State A–Z</option>
          </select>
        </div>
        <button
          type="button"
          onClick={downloadCsv}
          className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#0f2747] text-white text-xs font-bold hover:bg-[#1e3a5f] transition"
        >
          ↓ Download Full 50-State CSV
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left border-collapse">
          <thead>
            <tr className="border-b-2 border-slate-200 text-slate-500 uppercase text-[10px]">
              <th className="py-2.5 pr-3">State</th>
              <th className="py-2.5 px-2 text-right">Minor Hike</th>
              <th className="py-2.5 px-2 text-right">Major Hike (15+)</th>
              <th className="py-2.5 px-2 text-right">Lookback</th>
              <th className="py-2.5 px-2 text-right">Points (Min/Maj)</th>
              <th className="py-2.5 px-2">Traffic School</th>
              <th className="py-2.5 pl-2 text-right">Est. 3-Yr Surcharge*</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 tabular-nums">
            {rows.map((s) => {
              const yrs = Math.round(s.lookbackMonths / 12);
              const major3Yr = Math.round((2400 * s.majorHikePct) / 100) * yrs;
              return (
                <tr key={s.abbr} className="hover:bg-slate-50">
                  <td className="py-2.5 pr-3 font-semibold text-[#0f2747]">
                    <Link href={`/states/${s.slug}/`} className="hover:underline">
                      {s.name} ({s.abbr})
                    </Link>
                  </td>
                  <td className="py-2.5 px-2 text-right font-medium text-slate-700">+{s.minorHikePct}%</td>
                  <td className="py-2.5 px-2 text-right font-bold text-rose-700">+{s.majorHikePct}%</td>
                  <td className="py-2.5 px-2 text-right text-slate-600">{s.lookbackMonths} mo</td>
                  <td className="py-2.5 px-2 text-right text-slate-700">
                    {s.hasPoints ? `${s.minorPoints} / ${s.majorPoints}` : "0 (Conviction)"}
                  </td>
                  <td className="py-2.5 px-2">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        s.trafficSchoolEligible ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {s.trafficSchoolEligible ? "Eligible" : "No"}
                    </span>
                  </td>
                  <td className="py-2.5 pl-2 text-right font-bold text-[#0f2747]">
                    +${major3Yr.toLocaleString()}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="text-[11px] text-slate-500 mt-3">
        *Estimated 3-year surcharge modeled on a $2,400/yr baseline full-coverage auto policy for a 15+ mph over-limit conviction.
      </p>
    </div>
  );
}
