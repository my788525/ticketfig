"use client";

import { useState } from "react";

const DECISION_TREE_SVG = `<svg viewBox="0 0 720 300" width="100%" role="img" aria-label="Pay vs. Traffic School vs. Contest Decision Tree: choosing the lowest 3-year cost path for a speeding ticket">
  <title>Pay vs. Traffic School vs. Contest Decision Tree (2026)</title>
  <rect x="0" y="0" width="720" height="300" rx="12" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1"/>
  <!-- Root Node -->
  <rect x="230" y="16" width="260" height="44" rx="8" fill="#0f172a"/>
  <text x="360" y="35" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">Received Moving Violation?</text>
  <text x="360" y="50" text-anchor="middle" fill="#cbd5e1" font-size="10">Check 3-Yr Insurance Exposure First</text>

  <!-- Connector lines from Root -->
  <path d="M360 60 L360 80 M120 80 L600 80 M120 80 L120 100 M360 80 L360 100 M600 80 L600 100" stroke="#64748b" stroke-width="2" fill="none"/>

  <!-- Branch 1: Pay Fine -->
  <rect x="20" y="100" width="200" height="64" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="120" y="121" text-anchor="middle" fill="#991b1b" font-size="12" font-weight="700">1. Pay Fine Online</text>
  <text x="120" y="138" text-anchor="middle" fill="#7f1d1d" font-size="10.5">Guilty plea + MVR points</text>
  <text x="120" y="153" text-anchor="middle" fill="#7f1d1d" font-size="10.5">Triggers 36-mo rate hike</text>

  <path d="M120 164 L120 192" stroke="#dc2626" stroke-width="2" fill="none"/>
  <rect x="20" y="192" width="200" height="58" rx="8" fill="#991b1b"/>
  <text x="120" y="214" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="700">Outcome: Highest Cost</text>
  <text x="120" y="232" text-anchor="middle" fill="#fecaca" font-size="11" font-weight="600">$1,650 – $2,400+ (3-Yr)</text>

  <!-- Branch 2: Traffic School -->
  <rect x="260" y="100" width="200" height="64" rx="8" fill="#eff6ff" stroke="#0284c7" stroke-width="1.5"/>
  <text x="360" y="121" text-anchor="middle" fill="#075985" font-size="12" font-weight="700">2. Traffic School / DSC</text>
  <text x="360" y="138" text-anchor="middle" fill="#0c4a6e" font-size="10.5">Eligible? (No recent use)</text>
  <text x="360" y="153" text-anchor="middle" fill="#0c4a6e" font-size="10.5">Masks point from insurer</text>

  <path d="M360 164 L360 192" stroke="#0284c7" stroke-width="2" fill="none"/>
  <rect x="260" y="192" width="200" height="58" rx="8" fill="#075985"/>
  <text x="360" y="214" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="700">Outcome: Safe Mask</text>
  <text x="360" y="232" text-anchor="middle" fill="#bae6fd" font-size="11" font-weight="600">$280 – $350 (Fine + Fee)</text>

  <!-- Branch 3: Contest -->
  <rect x="500" y="100" width="200" height="64" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="600" y="121" text-anchor="middle" fill="#065f46" font-size="12" font-weight="700">3. Contest (Written / FOIA)</text>
  <text x="600" y="138" text-anchor="middle" fill="#064e3b" font-size="10.5">Radar log or officer no-show</text>
  <text x="600" y="153" text-anchor="middle" fill="#064e3b" font-size="10.5">TR-205 / Discovery brief</text>

  <path d="M600 164 L600 192" stroke="#059669" stroke-width="2" fill="none"/>
  <rect x="500" y="192" width="200" height="58" rx="8" fill="#065f46"/>
  <text x="600" y="214" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="700">Outcome: Highest ROI</text>
  <text x="600" y="232" text-anchor="middle" fill="#a7f3d0" font-size="11" font-weight="600">$0 Fine if Dismissed ($49 DIY)</text>

  <!-- Footer -->
  <text x="360" y="280" text-anchor="middle" fill="#475569" font-size="10.5" font-weight="600">Rule of Thumb: Never pay online before checking Traffic School eligibility or Radar/LiDAR calibration records.</text>
</svg>`;

export default function TicketDecisionTreeSvg() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmbed = () => {
    const html = `<figure style="margin:0;padding:16px;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;font-family:system-ui,-apple-system,sans-serif;max-width:740px;">
  ${DECISION_TREE_SVG}
  <figcaption style="margin-top:8px;font-size:12px;color:#475569;">Source: <a href="https://ticketfig.com/" style="color:#0f172a;font-weight:600;text-decoration:underline;">TicketFig — Pay vs. Traffic School vs. Contest Decision Tree</a></figcaption>
</figure>`;

    navigator.clipboard?.writeText(html).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            Pay vs. Traffic School vs. Contest Decision Tree
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Compare 3-year insurance exposure before entering a plea on a court portal.
          </p>
        </div>
      </div>

      <div
        className="w-full overflow-hidden"
        dangerouslySetInnerHTML={{ __html: DECISION_TREE_SVG }}
      />

      <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs text-slate-500">
          Zero-JS responsive vector diagram • WCAG AA contrast
        </span>
        <button
          type="button"
          onClick={handleCopyEmbed}
          className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-amber-300 transition shrink-0 cursor-pointer"
        >
          {copied ? "✓ Copied Embed HTML" : "Copy Embed Code (Free with Attribution)"}
        </button>
      </div>
    </div>
  );
}
