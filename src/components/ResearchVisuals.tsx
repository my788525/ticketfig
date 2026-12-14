"use client";

import { useState } from "react";

export default function ResearchVisuals() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyEmbed = (id: string, title: string) => {
    const code = `<div style="max-width:680px;font-family:system-ui,sans-serif;border:1px solid #e2e8f0;border-radius:12px;padding:16px;background:#fff;">
  <p style="margin:0 0 8px;font-weight:700;color:#0f2747;font-size:15px;">${title} (2026–2027)</p>
  <p style="margin:0 0 12px;color:#475569;font-size:13px;">Base Fine ($238) vs. 3-Year Insurance Surcharge ($1,806) — Total True Cost: $2,044.</p>
  <p style="margin:0;font-size:12px;color:#64748b;">Source: <a href="https://ticketfig.com/research/2026-50-state-speeding-ticket-insurance-hike-index/" style="color:#0f2747;font-weight:600;">TicketFig 2026 50-State Speeding Ticket Index</a></p>
</div>`;
    navigator.clipboard?.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 my-8">
      {/* Visual 1: Stacked Bar SVG */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0f2747] bg-slate-100 px-2.5 py-1 rounded-full">
              2026 National Benchmark
            </span>
            <button
              type="button"
              onClick={() => copyEmbed("stacked", "Speeding Ticket True Cost Breakdown")}
              className="text-xs font-semibold text-slate-600 hover:text-[#0f2747] border border-slate-200 rounded-lg px-2.5 py-1 transition"
            >
              {copiedId === "stacked" ? "✓ Embed Copied" : "Copy Embed Code (Free with Attribution)"}
            </button>
          </div>
          <h3 className="text-lg font-bold text-[#0f2747] mt-2">
            Base Fine ($238) vs. 3-Year Insurance Hike ($1,806)
          </h3>
          <p className="text-xs text-slate-600 mt-1 mb-4">
            Court fines represent only 11.6% of the 3-year financial impact of an uncontested speeding conviction.
          </p>
          <svg viewBox="0 0 460 130" className="w-full h-auto" role="img" aria-label="Stacked bar chart: Base Fine $238 vs 3-Year Insurance Hike $1,806">
            <text x="0" y="20" fontSize="11" fontWeight="700" fill="#334155">
              Total 3-Year Uncontested Exposure: $2,044
            </text>
            {/* Base Fine: 238 / 2044 = 11.6% -> ~50px */}
            <rect x="0" y="34" width="52" height="36" rx="4" fill="#0f2747" />
            {/* Insurance Hike: 1806 / 2044 = 88.4% -> ~388px */}
            <rect x="54" y="34" width="386" height="36" rx="4" fill="#e11d48" />
            <text x="6" y="56" fontSize="11" fontWeight="700" fill="#ffffff">
              $238
            </text>
            <text x="195" y="56" fontSize="12" fontWeight="700" fill="#ffffff">
              +$1,806 (88.4% Insurance Surcharge)
            </text>
            {/* Legend */}
            <rect x="0" y="88" width="12" height="12" rx="2" fill="#0f2747" />
            <text x="18" y="98" fontSize="11" fill="#334155">
              Base Fine + Court Assessments ($238)
            </text>
            <rect x="235" y="88" width="12" height="12" rx="2" fill="#e11d48" />
            <text x="253" y="98" fontSize="11" fill="#334155">
              3-Year Insurance Hike ($1,806)
            </text>
          </svg>
        </div>
        <div className="text-[11px] text-slate-500 mt-3 pt-3 border-t border-slate-100">
          Source: TicketFig 2026 50-State Actuarial &amp; Statutory Index ($2,400/yr baseline premium).
        </div>
      </div>

      {/* Visual 2: Contest Decision Tree SVG */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-900 bg-amber-100 px-2.5 py-1 rounded-full">
              Defense Flowchart
            </span>
            <button
              type="button"
              onClick={() => copyEmbed("tree", "Speeding Ticket Contest Decision Tree")}
              className="text-xs font-semibold text-slate-600 hover:text-[#0f2747] border border-slate-200 rounded-lg px-2.5 py-1 transition"
            >
              {copiedId === "tree" ? "✓ Embed Copied" : "Copy Embed Code (Free with Attribution)"}
            </button>
          </div>
          <h3 className="text-lg font-bold text-[#0f2747] mt-2">
            Speeding Ticket Contest Decision Tree
          </h3>
          <p className="text-xs text-slate-600 mt-1 mb-4">
            Evaluate statutory masking eligibility, written declaration rights, and radar/LiDAR discovery before paying.
          </p>
          <svg viewBox="0 0 460 155" className="w-full h-auto" role="img" aria-label="Speeding Ticket Contest Decision Tree">
            {/* Root */}
            <rect x="130" y="4" width="200" height="30" rx="6" fill="#0f2747" />
            <text x="230" y="23" fontSize="11" fontWeight="700" fill="#ffffff" textAnchor="middle">
              Citation Received (+MPH Over)
            </text>
            {/* Connectors */}
            <line x1="230" y1="34" x2="105" y2="58" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="230" y1="34" x2="355" y2="58" stroke="#94a3b8" strokeWidth="1.5" />
            {/* Branch Left */}
            <rect x="15" y="58" width="180" height="32" rx="6" fill="#ecfdf5" stroke="#059669" strokeWidth="1.2" />
            <text x="105" y="78" fontSize="10.5" fontWeight="700" fill="#065f46" textAnchor="middle">
              Written Decl. / Discovery?
            </text>
            {/* Branch Right */}
            <rect x="265" y="58" width="180" height="32" rx="6" fill="#fffbeb" stroke="#d97706" strokeWidth="1.2" />
            <text x="355" y="78" fontSize="10.5" fontWeight="700" fill="#92400e" textAnchor="middle">
              Traffic School Eligible?
            </text>
            {/* Sub-connectors */}
            <line x1="105" y1="90" x2="105" y2="112" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="355" y1="90" x2="355" y2="112" stroke="#94a3b8" strokeWidth="1.5" />
            {/* Leaf Left */}
            <rect x="10" y="112" width="190" height="34" rx="6" fill="#059669" />
            <text x="105" y="133" fontSize="10.5" fontWeight="700" fill="#ffffff" textAnchor="middle">
              Contest First (0-Pt Dismissal EV)
            </text>
            {/* Leaf Right */}
            <rect x="260" y="112" width="190" height="34" rx="6" fill="#d97706" />
            <text x="355" y="133" fontSize="10.5" fontWeight="700" fill="#ffffff" textAnchor="middle">
              Mask Points / PJC / Deferral
            </text>
          </svg>
        </div>
        <div className="text-[11px] text-slate-500 mt-3 pt-3 border-t border-slate-100">
          Never pay uncontested without checking point masking or calibration discovery rights.
        </div>
      </div>
    </section>
  );
}
