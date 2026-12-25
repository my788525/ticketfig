"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { TICKET_STATUTES_2026, type StateTicketStatute } from "@/data/ticket_statutes_2026";
import SummaryActionButtons from "@/components/SummaryActionButtons";

export const NON_DLC_STATES = new Set(["GA", "MA", "MI", "TN", "WI"]);
export const NON_NRVC_STATES = new Set(["AK", "CA", "MI", "MT", "OR", "WI"]);

function getReciprocity(ticketState: StateTicketStatute, homeState: StateTicketStatute) {
  const sameState = ticketState.abbr === homeState.abbr;
  const ticketInDlc = !NON_DLC_STATES.has(ticketState.abbr);
  const homeInDlc = !NON_DLC_STATES.has(homeState.abbr);
  const dlcApplies = !sameState && ticketInDlc && homeInDlc;

  const ticketInNrvc = !NON_NRVC_STATES.has(ticketState.abbr);
  const homeInNrvc = !NON_NRVC_STATES.has(homeState.abbr);
  const nrvcApplies = !sameState && ticketInNrvc && homeInNrvc;

  let pointTransferRisk: "High" | "Moderate" | "Low / Non-DLC" | "In-State" = "Low / Non-DLC";
  if (sameState) {
    pointTransferRisk = "In-State";
  } else if (dlcApplies) {
    pointTransferRisk = homeState.hasPoints ? "High" : "Moderate";
  }

  return {
    sameState,
    ticketInDlc,
    homeInDlc,
    dlcApplies,
    ticketInNrvc,
    homeInNrvc,
    nrvcApplies,
    pointTransferRisk,
  };
}

export default function DriverLicenseCompactLookup() {
  const [ticketAbbr, setTicketAbbr] = useState("CA");
  const [homeAbbr, setHomeAbbr] = useState("GA");
  const [filter, setFilter] = useState<"all" | "non-dlc" | "written">("all");
  const [search, setSearch] = useState("");

  const ticketState = useMemo(
    () => TICKET_STATUTES_2026.find((s) => s.abbr === ticketAbbr) ?? TICKET_STATUTES_2026[0],
    [ticketAbbr]
  );
  const homeState = useMemo(
    () => TICKET_STATUTES_2026.find((s) => s.abbr === homeAbbr) ?? TICKET_STATUTES_2026[0],
    [homeAbbr]
  );

  const result = useMemo(() => getReciprocity(ticketState, homeState), [ticketState, homeState]);

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return TICKET_STATUTES_2026.filter((s) => {
      if (filter === "non-dlc" && !NON_DLC_STATES.has(s.abbr)) return false;
      if (filter === "written" && !s.writtenDeclarationAvailable) return false;
      if (q && !s.name.toLowerCase().includes(q) && !s.abbr.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [filter, search]);

  function handleExportCsv() {
    const headers = [
      "State",
      "Abbr",
      "DLC Member",
      "NRVC Member",
      "Has Numeric Points",
      "Minor Points",
      "Major Points",
      "Written Declaration Eligible",
      "Written Declaration Statute",
      "Minor Insurance Hike %",
      "Major Insurance Hike %",
      "Lookback Months",
    ];
    const rows = TICKET_STATUTES_2026.map((s) => [
      `"${s.name}"`,
      s.abbr,
      NON_DLC_STATES.has(s.abbr) ? "No (Non-DLC)" : "Yes",
      NON_NRVC_STATES.has(s.abbr) ? "No (Non-NRVC)" : "Yes",
      s.hasPoints ? "Yes" : "No",
      s.minorPoints,
      s.majorPoints,
      s.writtenDeclarationAvailable ? "Yes" : "No",
      `"${s.writtenDeclarationStatute}"`,
      `${s.minorHikePct}%`,
      `${s.majorHikePct}%`,
      s.lookbackMonths,
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ticketfig-2026-dlc-nrvc-51-jurisdictions.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  const home3YrMinor = Math.round(
    2400 * (homeState.minorHikePct / 100) * (homeState.lookbackMonths / 12)
  );

  return (
    <div className="space-y-8">
      {/* Interactive State A <-> State B Lookup */}
      <div className="bg-white border-2 border-[#0f2747] rounded-2xl p-6 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#c8a24a]">
              Interactive Reciprocity Matrix
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f2747]">
              State A ↔ State B Driver License Compact &amp; NRVC Lookup
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setTicketAbbr(homeAbbr);
              setHomeAbbr(ticketAbbr);
            }}
            className="px-3.5 py-2 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-[#0f2747] transition cursor-pointer"
          >
            Swap State A ↔ State B
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="block space-y-1.5">
            <span className="text-xs font-bold text-slate-700">
              State A — Where You Received the Ticket
            </span>
            <select
              value={ticketAbbr}
              onChange={(e) => setTicketAbbr(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-[#0f2747]"
            >
              {TICKET_STATUTES_2026.map((s) => (
                <option key={s.abbr} value={s.abbr}>
                  {s.name} ({s.abbr}) {NON_DLC_STATES.has(s.abbr) ? "— Non-DLC" : "— DLC Member"}
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-bold text-slate-700">
              State B — Your Home Driver&apos;s License State
            </span>
            <select
              value={homeAbbr}
              onChange={(e) => setHomeAbbr(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-[#0f2747]"
            >
              {TICKET_STATUTES_2026.map((s) => (
                <option key={s.abbr} value={s.abbr}>
                  {s.name} ({s.abbr}) {NON_DLC_STATES.has(s.abbr) ? "— Non-DLC" : "— DLC Member"}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* Result KPI Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 tabular-nums">
          <div className="p-4 rounded-xl bg-[#0f2747] text-white space-y-1">
            <div className="text-[11px] uppercase text-slate-300 font-semibold">DLC Reciprocity</div>
            <div className="text-lg font-extrabold text-[#c8a24a]">
              {result.sameState
                ? "In-State Violation"
                : result.dlcApplies
                ? "Active (Both DLC)"
                : "Non-DLC Pair"}
            </div>
            <p className="text-[11px] text-slate-300 leading-snug">
              {result.sameState
                ? `${ticketState.name} applies its own DMV point schedule directly.`
                : result.dlcApplies
                ? `${ticketState.abbr} reports convictions to ${homeState.abbr} under DLC Art. III.`
                : `${!result.ticketInDlc ? ticketState.abbr : homeState.abbr} is outside the DLC (GA, MA, MI, TN, WI).`}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <div className="text-[11px] uppercase text-slate-500 font-bold">Point Transfer Risk</div>
            <div
              className={`text-lg font-extrabold ${
                result.pointTransferRisk === "High"
                  ? "text-rose-700"
                  : result.pointTransferRisk === "Moderate"
                  ? "text-amber-700"
                  : "text-emerald-700"
              }`}
            >
              {result.pointTransferRisk}
            </div>
            <p className="text-[11px] text-slate-600 leading-snug">
              {homeState.hasPoints
                ? `${homeState.abbr} assesses ${homeState.minorPoints}–${homeState.majorPoints} pts (${homeState.pointSystemName}) if transferred.`
                : `${homeState.abbr} uses no numeric DMV points, though convictions still hit MVR.`}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <div className="text-[11px] uppercase text-slate-500 font-bold">
              {ticketState.abbr} Written Contest
            </div>
            <div
              className={`text-lg font-extrabold ${
                ticketState.writtenDeclarationAvailable ? "text-emerald-700" : "text-slate-800"
              }`}
            >
              {ticketState.writtenDeclarationAvailable ? "Mail-In Eligible ✓" : "Court / Counsel"}
            </div>
            <p className="text-[11px] text-slate-600 leading-snug">
              {ticketState.writtenDeclarationStatute}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <div className="text-[11px] uppercase text-slate-500 font-bold">
              {homeState.abbr} Insurance Hike
            </div>
            <div className="text-lg font-extrabold text-rose-700">
              +{homeState.minorHikePct}% to +{homeState.majorHikePct}%/yr
            </div>
            <p className="text-[11px] text-slate-600 leading-snug">
              ~${home3YrMinor.toLocaleString()} over {homeState.lookbackMonths} mos on $2,400/yr policy.
            </p>
          </div>
        </div>

        {/* NRVC & Practical Guidance */}
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 space-y-1.5 leading-relaxed">
          <div className="font-extrabold">
            NRVC (Failure to Pay/Appear) Status:{" "}
            {result.sameState
              ? "In-state court hold"
              : result.nrvcApplies
              ? "Active NRVC Reciprocity"
              : "Non-NRVC Pair"}
          </div>
          <p>
            {result.sameState
              ? `Ignoring a ${ticketState.name} ticket triggers direct in-state license suspension.`
              : result.nrvcApplies
              ? `Both ${ticketState.name} and ${homeState.name} belong to the Non-Resident Violator Compact (NRVC). Unpaid tickets or missed court dates in ${ticketState.abbr} trigger an automatic license suspension in ${homeState.abbr}.`
              : `At least one state (${!result.ticketInNrvc ? ticketState.abbr : homeState.abbr}) is not in the NRVC (AK, CA, MI, MT, OR, WI). However, ${ticketState.abbr} can still suspend local driving privileges and issue a bench warrant.`}
          </p>
        </div>

        <SummaryActionButtons
          summaryText={[
            `TicketFig 2026–2027 DLC / NRVC Reciprocity Summary`,
            `Ticket State: ${ticketState.name} (${ticketState.abbr}) | Home License State: ${homeState.name} (${homeState.abbr})`,
            `DLC Reciprocity: ${result.sameState ? "In-State Violation" : result.dlcApplies ? "Active (Both DLC Members)" : "Non-DLC Pair (GA, MA, MI, TN, WI)"}`,
            `NRVC Suspension Risk: ${result.sameState ? "In-state court hold" : result.nrvcApplies ? "Active NRVC Reciprocity (Failure to pay/appear suspends home license)" : "Non-NRVC Pair (Local privilege hold / warrant risk remains)"}`,
            `Point Transfer Risk: ${result.pointTransferRisk} (${homeState.hasPoints ? `${homeState.minorPoints}–${homeState.majorPoints} pts under ${homeState.pointSystemName}` : "No numeric DMV points"})`,
            `Mail-In Written Contest (${ticketState.abbr}): ${ticketState.writtenDeclarationAvailable ? `Eligible (${ticketState.writtenDeclarationStatute})` : "Court appearance or local counsel"}`,
            `Estimated ${homeState.abbr} Auto Insurance Hike: +${homeState.minorHikePct}% to +${homeState.majorHikePct}%/yr (~$${home3YrMinor.toLocaleString()} over ${homeState.lookbackMonths} mos on $2,400/yr policy)`,
            `Source: https://ticketfig.com/driver-license-compact/`,
          ].join("\n")}
        />
      </div>

      {/* 51-Jurisdiction Native HTML Table + CSV Export */}
      <div id="dlc-matrix" className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-[#0f2747]">
              2026 51-Jurisdiction DLC, NRVC &amp; Insurance Exposure Directory
            </h2>
            <p className="text-xs text-slate-600 mt-1">
              Full 50 states + DC comparison of Driver License Compact membership, NRVC status, DMV points, Written Declaration eligibility, and insurer surcharge %.
            </p>
          </div>
          <button
            type="button"
            onClick={handleExportCsv}
            className="px-4 py-2 rounded-xl bg-[#059669] hover:bg-emerald-600 text-white text-xs font-bold transition cursor-pointer"
          >
            Export 51-State CSV ↓
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "all", label: "All 51 Jurisdictions" },
                { id: "non-dlc", label: "5 Non-DLC States (GA, MA, MI, TN, WI)" },
                { id: "written", label: "Written Declaration Eligible" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                  filter === tab.id
                    ? "bg-[#0f2747] text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter state or abbr..."
            aria-label="Filter jurisdictions"
            className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs text-slate-900 bg-white min-w-[180px]"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse tabular-nums">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[10px]">
                <th className="py-3 px-3">Jurisdiction</th>
                <th className="py-3 px-3">DLC Member</th>
                <th className="py-3 px-3">NRVC Member</th>
                <th className="py-3 px-3">Minor / Major Pts</th>
                <th className="py-3 px-3">Written Declaration</th>
                <th className="py-3 px-3">Insurance Hike</th>
                <th className="py-3 px-3 text-right">Dossier</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRows.map((s) => {
                const isDlc = !NON_DLC_STATES.has(s.abbr);
                const isNrvc = !NON_NRVC_STATES.has(s.abbr);
                return (
                  <tr key={s.abbr} className="hover:bg-slate-50/70">
                    <td className="py-2.5 px-3 font-bold text-[#0f2747] whitespace-nowrap">
                      {s.name} ({s.abbr})
                    </td>
                    <td className="py-2.5 px-3">
                      {isDlc ? (
                        <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">
                          Yes
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-bold">
                          Non-DLC
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-3">
                      {isNrvc ? (
                        <span className="text-slate-700 font-semibold">Yes</span>
                      ) : (
                        <span className="text-amber-800 font-semibold">Non-NRVC</span>
                      )}
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-slate-800">
                      {s.hasPoints ? `${s.minorPoints} / ${s.majorPoints} pts` : "No Numeric Pts"}
                    </td>
                    <td className="py-2.5 px-3 text-slate-700">
                      {s.writtenDeclarationAvailable ? (
                        <span className="text-emerald-700 font-bold">
                          Eligible ({s.writtenDeclarationStatute})
                        </span>
                      ) : (
                        <span className="text-slate-500">Court / Counsel</span>
                      )}
                    </td>
                    <td className="py-2.5 px-3 font-bold text-rose-700">
                      +{s.minorHikePct}% to +{s.majorHikePct}%/yr
                    </td>
                    <td className="py-2.5 px-3 text-right whitespace-nowrap">
                      <Link
                        href={`/states/${s.slug}/`}
                        className="font-bold text-[#0f2747] underline hover:text-[#c8a24a]"
                      >
                        {s.abbr} Guide →
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
