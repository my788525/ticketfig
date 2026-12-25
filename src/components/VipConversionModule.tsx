'use client';

import { useEffect, useRef, useState } from 'react';

// Dodo Payments Checkout URLs
// Tier 1 ($9): Written Contest / TBWD Template
// TODO: Replace with $9 single-template Dodo link when created
export const DODO_TIER1_URL =
  'https://mail.lianu.com/api/creem/checkout?pid=prod_7T5pRdrGrJugfSOB1sXZfb&src=ticketfig_tier1_tbwd&redirect_url=https%3A%2F%2Fticketfig.com%2Ftoolkits%2F%3Fstatus%3Dsuccess';
// Tier 2 ($19): Complete Ticket Defense & Discovery Kit (MOST POPULAR)
export const DODO_TIER2_URL =
  'https://mail.lianu.com/api/creem/checkout?pid=prod_7T5pRdrGrJugfSOB1sXZfb&src=ticketfig_tier2_defense&redirect_url=https%3A%2F%2Fticketfig.com%2Ftoolkits%2F%3Fstatus%3Dsuccess';

interface VipConversionModuleProps {
  stateName: string;
  mphOver: number;
  insuranceHike3Yr: number;
  totalTrueCost3Yr: number;
  defensePath?: string;
}

function trackVipEvent(eventName: string, payload: Record<string, unknown>) {
  try {
    const w = window as unknown as {
      matrixAnalytics?: { track?: (name: string, data?: Record<string, unknown>) => void };
      _m?: { track?: (name: string, data?: Record<string, unknown>) => void };
    };
    if (w.matrixAnalytics?.track) {
      w.matrixAnalytics.track(eventName, payload);
    } else if (w._m?.track) {
      w._m.track(eventName, payload);
    }
  } catch {
    // Safe no-op
  }
}

export default function VipConversionModule({
  stateName,
  mphOver,
  insuranceHike3Yr,
  totalTrueCost3Yr,
  defensePath = 'Trial by Written Declaration / Informal Discovery',
}: VipConversionModuleProps) {
  const previewRef = useRef<HTMLDivElement | null>(null);
  const [viewedTracked, setViewedTracked] = useState(false);

  const fmt = (n: number) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(n);

  const [todayStr, setTodayStr] = useState('');
  useEffect(() => {
    setTodayStr(
      new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    );
  }, []);

  useEffect(() => {
    const el = previewRef.current;
    if (!el || viewedTracked || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          trackVipEvent('vip_preview_viewed', {
            site: 'ticketfig.com',
            state: stateName,
            amount: insuranceHike3Yr,
          });
          setViewedTracked(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [stateName, insuranceHike3Yr, viewedTracked]);

  const downloadIcsReminder = () => {
    trackVipEvent('vip_free_checklist_clicked', {
      site: 'ticketfig.com',
      state: stateName,
      action: 'ics_reminder',
    });
    const target = new Date();
    target.setDate(target.getDate() + 14);
    const ymd = target.toISOString().slice(0, 10).replace(/-/g, '');
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//TicketFig//Court Date Reminder//EN',
      'BEGIN:VEVENT',
      `UID:ticketfig-${ymd}@ticketfig.com`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`,
      `DTSTART;VALUE=DATE:${ymd}`,
      `SUMMARY:${stateName} Traffic Ticket Appearance / Discovery Deadline (+${mphOver} MPH)`,
      `DESCRIPTION:Submit your Informal Discovery Request or TBWD before your court appearance deadline to protect against ${fmt(insuranceHike3Yr)} in 3-year insurance hikes. Return to https://ticketfig.com/`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'traffic-ticket-court-deadline.ics';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handlePrintChecklist = () => {
    trackVipEvent('vip_free_checklist_clicked', {
      site: 'ticketfig.com',
      state: stateName,
      action: 'print_checklist',
    });
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <section
      ref={previewRef}
      aria-label="Traffic Ticket TBWD & Discovery Request Kit"
      className="space-y-4 mt-4 text-left"
    >
      {/* [C1] DYNAMIC FROSTED-GLASS PRE-FILLED PAGE-1 PREVIEW */}
      <div className="bg-white rounded-2xl border-2 border-slate-300 shadow-md overflow-hidden text-slate-900">
        <div className="bg-slate-900 text-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-amber-400" />
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
              Page 1 Preview · Auto-Populated From Your Citation
            </span>
          </div>
          <span className="text-[11px] font-semibold bg-amber-500/20 border border-amber-400/40 text-amber-200 px-2.5 py-0.5 rounded-full">
            Verified 2026 Traffic Procedure · Unlike Generic AI Drafts
          </span>
        </div>

        <div className="p-5 font-serif space-y-3">
          <div className="border-b border-slate-200 pb-2.5 flex flex-wrap justify-between gap-2 text-xs text-slate-600 font-sans">
            <div>
              <strong className="text-slate-900">INFORMAL DISCOVERY &amp; WRITTEN DECLARATION REQUEST</strong>
              <div>Date: {todayStr} · Jurisdiction: {stateName} (+{mphOver} MPH)</div>
            </div>
            <div className="text-right">
              <div>3-Yr Insurance Hike: <strong className="text-rose-700">{fmt(insuranceHike3Yr)}</strong></div>
              <div>3-Yr True Cost: <strong>{fmt(totalTrueCost3Yr)}</strong></div>
            </div>
          </div>

          <div className="text-xs font-sans font-bold uppercase tracking-wide text-slate-800 bg-slate-100 px-3 py-2 rounded-lg border border-slate-200">
            DEFENSE PATH: {defensePath}
          </div>

          <p className="text-sm leading-relaxed text-slate-800">
            <strong>To the Clerk of the Traffic Court &amp; Citing Agency:</strong> Pursuant to applicable {stateName} discovery rules, Defendant formally requests copies of all officer notes, radar/lidar calibration certificates, and engineering speed-survey records for the alleged +{mphOver} MPH citation.
          </p>

          <div className="relative pt-1">
            <div
              className="select-none pointer-events-none space-y-2.5 text-sm leading-relaxed text-slate-700 p-3 rounded-xl bg-slate-50/70"
              style={{ filter: 'blur(5px)' }}
            >
              <p>
                <strong>2. RADAR / LIDAR CALIBRATION &amp; SPEED SURVEY DEMAND:</strong> Please produce tuning-fork calibration logs, officer certification records, and the current Engineering &amp; Traffic Survey (ETS) establishing the prima facie speed limit.
              </p>
              <p>
                <strong>3. WRITTEN DECLARATION / MITIGATION STATEMENT:</strong> Defendant reserves all rights to contest prima facie elements or request traffic school masking to prevent {fmt(insuranceHike3Yr)} in 36-month insurance surcharges.
              </p>
            </div>

            <div className="mt-2.5 text-center">
              <span className="inline-block text-[11px] font-sans font-semibold text-amber-900 bg-amber-50 border border-amber-200 rounded-full px-3 py-1">
                Includes formal radar/lidar calibration log &amp; engineering speed-survey discovery requests — structured for real traffic court procedures.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* [C2] 2-TIER ANCHOR PRICING CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-col justify-between space-y-3 text-slate-900">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Tier 1 · Impulse Entry
              </span>
              <span className="text-lg font-black text-slate-900">$9</span>
            </div>
            <h3 className="text-base font-extrabold text-slate-900">
              Written Contest / TBWD Template
            </h3>
            <ul className="text-xs text-slate-700 space-y-1 pt-1">
              <li>✓ Pre-filled Trial by Written Declaration / Written Mitigation Statement (DOCX + PDF)</li>
              <li>✓ State-specific procedural timeline &amp; bail-posting guide</li>
            </ul>
          </div>

          <a
            href={DODO_TIER1_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-offer-action="buy"
            data-offer-tier="tier1"
            onClick={() =>
              trackVipEvent('vip_tier_clicked', {
                site: 'ticketfig.com',
                tier: 'tier1',
                state: stateName,
                amount: insuranceHike3Yr,
              })
            }
            className="w-full inline-flex items-center justify-center rounded-xl border-2 border-slate-900 bg-white hover:bg-slate-900 hover:text-white px-4 py-2.5 text-xs font-black text-slate-900 transition no-underline text-center"
          >
            Get {stateName} Written Contest Template ($9) →
          </a>
        </div>

        <div className="bg-slate-900 text-white rounded-2xl border-2 border-amber-400 p-4 shadow-lg flex flex-col justify-between space-y-3 relative">
          <div className="absolute -top-3 right-4 bg-amber-400 text-slate-950 text-[10px] font-black uppercase tracking-wider px-3 py-0.5 rounded-full shadow">
            MOST POPULAR
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                Tier 2 · Complete Action Dossier
              </span>
              <span className="text-lg font-black text-white">$19</span>
            </div>
            <h3 className="text-base font-extrabold text-white">
              Complete Ticket Defense &amp; Discovery Kit
            </h3>
            <ul className="text-xs text-slate-200 space-y-1 pt-1">
              <li>✓ Everything in Tier 1 (Pre-filled DOCX + PDF)</li>
              <li>✓ Informal Discovery Request Letter (officer notes, radar/lidar calibration, speed survey)</li>
              <li>✓ Traffic School Masking &amp; Point-Reduction Checklist</li>
              <li>✓ Courtroom / Hearing Preparation Script &amp; Certified Mail Filing SOP</li>
            </ul>
          </div>

          <a
            href={DODO_TIER2_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-offer-action="buy"
            data-offer-tier="tier2"
            onClick={() =>
              trackVipEvent('vip_tier_clicked', {
                site: 'ticketfig.com',
                tier: 'tier2',
                state: stateName,
                amount: insuranceHike3Yr,
              })
            }
            className="w-full inline-flex items-center justify-center rounded-xl bg-amber-400 hover:bg-amber-300 px-4 py-2.5 text-xs font-black text-slate-950 transition no-underline text-center shadow"
          >
            Protect Against {fmt(insuranceHike3Yr)} Insurance Hike — Get Defense Kit ($19) →
          </a>
        </div>
      </div>

      {/* [C3] NORTH AMERICAN CHECKOUT TRUST STRIP */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-[11px] font-semibold text-slate-700">
        <div>✓ Instant PDF + Editable DOCX Download</div>
        <div>✓ No Account or Subscription Required</div>
        <div>✓ Apple Pay · Google Pay · Major Cards (Dodo Payments)</div>
        <div>✓ 14-Day Money-Back Guarantee · support@ticketfig.com</div>
      </div>

      {/* [C4] "NOT READY YET" RETENTION HOOK */}
      <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3 text-slate-900 print:border-slate-400">
        <div className="space-y-0.5">
          <div className="text-xs font-extrabold text-slate-900">
            Need time to check your citation details or court date first?
          </div>
          <div className="text-[11px] text-slate-600">
            Save a free {stateName} discovery checklist or add your court appearance deadline.
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 print:hidden">
          <button
            type="button"
            onClick={handlePrintChecklist}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-800 transition cursor-pointer"
          >
            Print Free {stateName} Ticket Appearance Deadline &amp; Discovery Checklist
          </button>
          <button
            type="button"
            onClick={downloadIcsReminder}
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 px-3 py-1.5 text-xs font-bold text-amber-900 transition cursor-pointer"
          >
            + Add Court Date (.ics)
          </button>
        </div>
      </div>
    </section>
  );
}
