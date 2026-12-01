'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { TICKET_STATUTES_2026, type StateTicketStatute } from '@/data/ticket_statutes_2026';

type ChartMetric = 'minorHikePct' | 'majorHikePct' | 'assessmentMultiplier';
type SortKey =
  | 'name'
  | 'minorHikePct'
  | 'majorHikePct'
  | 'assessmentMultiplier'
  | 'stateSurchargeAmount3Yr';

const REPORT_URL =
  'https://ticketfig.com/reports/2026-us-50-state-traffic-ticket-and-radar-appeal-index/';

const CITATION_TEXT = `TicketFig Legal & Actuarial Research. (2026). 2026 US 50-State Traffic Ticket & Radar Appeal Index: Statutory Insurance Surcharges, Penalty Multipliers, and Written Declaration Eligibility Across 51 Jurisdictions. TicketFig. ${REPORT_URL}`;

export default function TrafficTicketIndexReportClient() {
  const [search, setSearch] = useState('');
  const [wdFilter, setWdFilter] = useState<'all' | 'yes' | 'no'>('all');
  const [pointsFilter, setPointsFilter] = useState<'all' | 'yes' | 'no'>('all');
  const [schoolFilter, setSchoolFilter] = useState<'all' | 'yes' | 'no'>('all');
  const [sortKey, setSortKey] = useState<SortKey>('minorHikePct');
  const [sortAsc, setSortAsc] = useState(false);

  const [chartMetric, setChartMetric] = useState<ChartMetric>('minorHikePct');
  const [showEmbedBox, setShowEmbedBox] = useState(false);
  const [copiedEmbed, setCopiedEmbed] = useState(false);
  const [copiedCite, setCopiedCite] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return TICKET_STATUTES_2026.filter((s) => {
      if (wdFilter === 'yes' && !s.writtenDeclarationAvailable) return false;
      if (wdFilter === 'no' && s.writtenDeclarationAvailable) return false;
      if (pointsFilter === 'yes' && !s.hasPoints) return false;
      if (pointsFilter === 'no' && s.hasPoints) return false;
      if (schoolFilter === 'yes' && !s.trafficSchoolEligible) return false;
      if (schoolFilter === 'no' && s.trafficSchoolEligible) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.abbr.toLowerCase().includes(q) ||
        s.statuteRef.toLowerCase().includes(q) ||
        s.writtenDeclarationStatute.toLowerCase().includes(q)
      );
    }).sort((a, b) => {
      let cmp = 0;
      if (sortKey === 'name') {
        cmp = a.name.localeCompare(b.name);
      } else {
        cmp = a[sortKey] - b[sortKey];
      }
      return sortAsc ? cmp : -cmp;
    });
  }, [search, wdFilter, pointsFilter, schoolFilter, sortKey, sortAsc]);

  const top10 = useMemo(() => {
    return [...TICKET_STATUTES_2026]
      .sort((a, b) => b[chartMetric] - a[chartMetric] || a.name.localeCompare(b.name))
      .slice(0, 10);
  }, [chartMetric]);

  const maxChartVal = useMemo(() => {
    return Math.max(...top10.map((s) => s[chartMetric]), 1);
  }, [top10, chartMetric]);

  const embedSnippet = `<iframe src="${REPORT_URL}#top-10-chart" width="100%" height="560" style="border:1px solid #cbd5e1;border-radius:14px;" loading="lazy" title="TicketFig 2026 Top-10 Traffic Ticket Exposure Chart"></iframe>\n<p style="font-size:12px;color:#475569;margin-top:6px;">Source: <a href="${REPORT_URL}" target="_blank" rel="noopener">TicketFig 2026 US 50-State Traffic Ticket &amp; Radar Appeal Index</a> (51 Jurisdictions)</p>`;

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(key === 'name');
    }
  };

  const handleCopyEmbed = () => {
    navigator.clipboard?.writeText(embedSnippet).catch(() => {});
    setCopiedEmbed(true);
    setShowEmbedBox(true);
    setTimeout(() => setCopiedEmbed(false), 2200);
  };

  const handleCopyCite = () => {
    navigator.clipboard?.writeText(CITATION_TEXT).catch(() => {});
    setCopiedCite(true);
    setTimeout(() => setCopiedCite(false), 2200);
  };

  const exportCsv = () => {
    const headers = [
      'Abbr',
      'Jurisdiction',
      'PointSystem',
      'HasPoints',
      'MinorPoints',
      'MajorPoints',
      'MinorHikePct',
      'MajorHikePct',
      'LookbackMonths',
      'AssessmentMultiplier',
      'StateSurcharge3YrUSD',
      'BaseFineMinorMinUSD',
      'BaseFineMinorMaxUSD',
      'BaseFineMajorMinUSD',
      'BaseFineMajorMaxUSD',
      'WrittenDeclarationAvailable',
      'WrittenDeclarationStatute',
      'TrafficSchoolEligible',
      'StatuteRef',
      'OfficialUrl',
    ];
    const esc = (v: string | number | boolean) => {
      const str = String(v ?? '');
      return /[",\n]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
    };
    const lines = [
      headers.join(','),
      ...filtered.map((s: StateTicketStatute) =>
        [
          s.abbr,
          s.name,
          s.pointSystemName,
          s.hasPoints,
          s.minorPoints,
          s.majorPoints,
          s.minorHikePct,
          s.majorHikePct,
          s.lookbackMonths,
          s.assessmentMultiplier,
          s.stateSurchargeAmount3Yr,
          s.baseFineMinor[0],
          s.baseFineMinor[1],
          s.baseFineMajor[0],
          s.baseFineMajor[1],
          s.writtenDeclarationAvailable,
          s.writtenDeclarationStatute,
          s.trafficSchoolEligible,
          s.statuteRef,
          s.officialUrl,
        ]
          .map(esc)
          .join(',')
      ),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ticketfig-2026-traffic-ticket-index-${filtered.length}-jurisdictions.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const metricLabel =
    chartMetric === 'minorHikePct'
      ? 'Minor Speeding (1–14 mph over) Annual Auto Insurance Hike (%)'
      : chartMetric === 'majorHikePct'
        ? 'Major Speeding (15–29+ mph over) Annual Auto Insurance Hike (%)'
        : 'Statutory Court Penalty Assessment Multiplier (x Base Fine)';

  return (
    <div className="space-y-12">
      {/* Top-10 Embeddable Comparison Chart */}
      <section
        id="top-10-chart"
        className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <div className="space-y-1">
            <div className="text-xs font-mono uppercase tracking-wider text-amber-600 font-bold">
              EXHIBIT 1 · TOP-10 JURISDICTION BENCHMARK
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0b1120]">
              Top-10 Highest Exposure Jurisdictions (2026)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">{metricLabel}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyEmbed}
              className="px-3.5 py-2 rounded-xl bg-[#0b1120] hover:bg-slate-800 text-white text-xs font-bold cursor-pointer transition"
            >
              {copiedEmbed ? '✓ Copied Embed HTML' : '<Embed This Chart>'}
            </button>
            <button
              type="button"
              onClick={handleCopyCite}
              className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-extrabold cursor-pointer transition"
            >
              {copiedCite ? '✓ Copied Citation' : 'Cite Report'}
            </button>
          </div>
        </div>

        {/* Metric Switcher */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'minorHikePct', label: 'Minor Insurance Hike (%)' },
            { id: 'majorHikePct', label: 'Major Insurance Hike (%)' },
            { id: 'assessmentMultiplier', label: 'Court Assessment Multiplier (x)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setChartMetric(tab.id as ChartMetric)}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold cursor-pointer transition border ${
                chartMetric === tab.id
                  ? 'bg-[#0b1120] text-white border-[#0b1120]'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Bar Chart */}
        <div className="space-y-3">
          {top10.map((s, idx) => {
            const val = s[chartMetric];
            const widthPct = Math.max(8, Math.round((val / maxChartVal) * 100));
            const formatted =
              chartMetric === 'assessmentMultiplier' ? `${val.toFixed(2)}x` : `+${val}%`;
            return (
              <div key={s.abbr} className="grid grid-cols-12 items-center gap-3 text-xs sm:text-sm">
                <div className="col-span-4 sm:col-span-3 font-semibold text-slate-800 truncate">
                  <span className="text-slate-400 font-mono mr-1.5">#{idx + 1}</span>
                  <Link href={`/states/${s.slug}/`} className="hover:text-amber-600 hover:underline">
                    {s.name} ({s.abbr})
                  </Link>
                </div>
                <div className="col-span-6 sm:col-span-7 bg-slate-100 rounded-lg h-7 overflow-hidden flex items-center">
                  <div
                    className="h-full bg-gradient-to-r from-[#0f2747] to-amber-500 rounded-lg transition-all duration-300"
                    style={{ width: `${widthPct}%` }}
                  />
                </div>
                <div className="col-span-2 text-right font-mono font-bold text-[#0b1120] tabular-nums">
                  {formatted}
                </div>
              </div>
            );
          })}
        </div>

        {showEmbedBox && (
          <div className="bg-slate-900 text-slate-200 rounded-xl p-4 space-y-2 border border-slate-800">
            <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-amber-400">
              <span>Embeddable Chart HTML Snippet</span>
              <button
                type="button"
                onClick={() => setShowEmbedBox(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                Close
              </button>
            </div>
            <pre className="text-[11px] font-mono overflow-x-auto whitespace-pre-wrap text-slate-300">
              {embedSnippet}
            </pre>
          </div>
        )}
      </section>

      {/* 51-Jurisdiction Searchable / Filterable Table */}
      <section
        id="jurisdiction-table"
        className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-5"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-amber-600 font-bold">
              EXHIBIT 2 · COMPLETE 51-JURISDICTION STATUTORY MATRIX
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0b1120]">
              50 States + D.C. Traffic Citation &amp; Appeal Index
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Showing <span className="font-bold text-slate-900">{filtered.length}</span> of{' '}
              {TICKET_STATUTES_2026.length} jurisdictions. Click column headers to sort.
            </p>
          </div>
          <button
            type="button"
            onClick={exportCsv}
            className="px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-extrabold cursor-pointer transition shrink-0"
          >
            Export Filtered CSV ({filtered.length} Rows) ↓
          </button>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search state, abbr (CA), or statute..."
            aria-label="Search jurisdictions"
            className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          <select
            value={wdFilter}
            onChange={(e) => setWdFilter(e.target.value as 'all' | 'yes' | 'no')}
            aria-label="Filter by written declaration eligibility"
            className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            <option value="all">Written Declaration: All (51)</option>
            <option value="yes">Mail-In / Written Contest Available (15)</option>
            <option value="no">In-Person / Counsel Required (36)</option>
          </select>
          <select
            value={pointsFilter}
            onChange={(e) => setPointsFilter(e.target.value as 'all' | 'yes' | 'no')}
            aria-label="Filter by DMV point system"
            className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            <option value="all">DMV Point System: All (51)</option>
            <option value="yes">Numeric Point System (40)</option>
            <option value="no">No Numeric Point Scale (11)</option>
          </select>
          <select
            value={schoolFilter}
            onChange={(e) => setSchoolFilter(e.target.value as 'all' | 'yes' | 'no')}
            aria-label="Filter by traffic school eligibility"
            className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            <option value="all">Traffic School: All (51)</option>
            <option value="yes">Traffic School Eligible (45)</option>
            <option value="no">No Standard Traffic School (6)</option>
          </select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto border border-slate-200 rounded-xl">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-900 text-white text-[11px] uppercase tracking-wider">
                <th className="py-3 px-3.5">
                  <button
                    type="button"
                    onClick={() => handleSort('name')}
                    className="font-bold hover:text-amber-400 cursor-pointer text-left"
                  >
                    Jurisdiction {sortKey === 'name' ? (sortAsc ? '▲' : '▼') : ''}
                  </button>
                </th>
                <th className="py-3 px-3.5">
                  <button
                    type="button"
                    onClick={() => handleSort('minorHikePct')}
                    className="font-bold hover:text-amber-400 cursor-pointer text-left"
                  >
                    Minor Hike {sortKey === 'minorHikePct' ? (sortAsc ? '▲' : '▼') : ''}
                  </button>
                </th>
                <th className="py-3 px-3.5">
                  <button
                    type="button"
                    onClick={() => handleSort('majorHikePct')}
                    className="font-bold hover:text-amber-400 cursor-pointer text-left"
                  >
                    Major Hike {sortKey === 'majorHikePct' ? (sortAsc ? '▲' : '▼') : ''}
                  </button>
                </th>
                <th className="py-3 px-3.5">
                  <button
                    type="button"
                    onClick={() => handleSort('assessmentMultiplier')}
                    className="font-bold hover:text-amber-400 cursor-pointer text-left"
                  >
                    Court Mult.{' '}
                    {sortKey === 'assessmentMultiplier' ? (sortAsc ? '▲' : '▼') : ''}
                  </button>
                </th>
                <th className="py-3 px-3.5">
                  <button
                    type="button"
                    onClick={() => handleSort('stateSurchargeAmount3Yr')}
                    className="font-bold hover:text-amber-400 cursor-pointer text-left"
                  >
                    3-Yr DMV Fee{' '}
                    {sortKey === 'stateSurchargeAmount3Yr' ? (sortAsc ? '▲' : '▼') : ''}
                  </button>
                </th>
                <th className="py-3 px-3.5">Written Decl.</th>
                <th className="py-3 px-3.5">Traffic School</th>
                <th className="py-3 px-3.5">Lookback</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filtered.map((s) => (
                <tr key={s.abbr} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-3.5 font-semibold text-slate-900">
                    <Link
                      href={`/states/${s.slug}/`}
                      className="text-[#0f2747] hover:text-amber-600 hover:underline font-bold"
                    >
                      {s.name} ({s.abbr})
                    </Link>
                    <div className="text-[11px] text-slate-500 font-normal truncate max-w-[220px]">
                      {s.statuteRef}
                    </div>
                  </td>
                  <td className="py-3 px-3.5 font-mono font-bold text-slate-800 tabular-nums">
                    +{s.minorHikePct}%
                  </td>
                  <td className="py-3 px-3.5 font-mono font-bold text-rose-700 tabular-nums">
                    +{s.majorHikePct}%
                  </td>
                  <td className="py-3 px-3.5 font-mono text-slate-700 tabular-nums">
                    {s.assessmentMultiplier.toFixed(2)}x
                  </td>
                  <td className="py-3 px-3.5 font-mono text-slate-700 tabular-nums">
                    {s.stateSurchargeAmount3Yr > 0 ? `$${s.stateSurchargeAmount3Yr}` : '—'}
                  </td>
                  <td className="py-3 px-3.5">
                    {s.writtenDeclarationAvailable ? (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800">
                        Yes
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-600">
                        No
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-3.5">
                    {s.trafficSchoolEligible ? (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-sky-100 text-sky-800">
                        Eligible
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-600">
                        None
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-3.5 font-mono text-slate-600 tabular-nums">
                    {s.lookbackMonths} mo
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
