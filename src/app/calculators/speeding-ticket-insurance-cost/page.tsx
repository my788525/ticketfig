import type { Metadata } from "next";
import Link from "next/link";
import SpeedingTicketCostCalculator from "@/components/calculators/SpeedingTicketCostCalculator";
import StatutoryAuditStamp from "@/components/StatutoryAuditStamp";
import {
  JsonLd,
  webApplicationJsonLd,
  articleJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
} from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Speeding Ticket Insurance Cost: 3-Year Hike & Breakeven (2026–2027)",
  description:
    "Calculate your 3-year insurance hike vs fight-vs-pay breakeven for 2026–2027. Compare court fines, DMV points, and 51-jurisdiction surcharge estimates in seconds.",
  alternates: {
    canonical: "/calculators/speeding-ticket-insurance-cost/",
  },
};

const SOURCES = [
  {
    label: "California Legislative Information — Cal. Veh. Code §§ 22349, 40802, 40902, 42005 (.gov)",
    url: "https://leginfo.legislature.ca.gov/",
    note: "Base speeding bail schedules, Trial by Written Declaration, and confidential traffic school masking.",
  },
  {
    label: "California Courts Self-Help — Traffic Tickets & Trial by Written Declaration (.gov)",
    url: "https://www.courts.ca.gov/",
    note: "Judicial Council uniform bail and penalty schedule procedures (Form TR-205 / TR-220).",
  },
  {
    label: "New York State DMV — Point System & Driver Responsibility Assessment (.gov)",
    url: "https://dmv.ny.gov/points-and-penalties/the-new-york-state-driver-point-system",
    note: "6-point 18-month DRA threshold ($300+ over 3 years) and PIRP point-reduction rules.",
  },
  {
    label: "NHTSA — Speeding Enforcement & Safety Countermeasures (.gov)",
    url: "https://www.nhtsa.gov/risky-driving/speeding",
    note: "Federal speed-measuring device performance benchmarks and corridor enforcement standards.",
  },
  {
    label: "U.S. Bureau of Labor Statistics (BLS) — Consumer Price Index: Motor Vehicle Insurance (.gov)",
    url: "https://www.bls.gov/cpi/",
    note: "National auto insurance premium inflation baseline informing 2026–2027 36-month surcharge modeling.",
  },
  {
    label: "Insurance Institute for Highway Safety (IIHS) — State Speed Laws & Enforcement",
    url: "https://www.iihs.org/topics/speed",
    note: "50-state statutory maximum speed limits and automated enforcement classifications.",
  },
];

const FAQS = [
  {
    question: "How much does a speeding ticket raise car insurance over 3 years?",
    answer:
      "Across U.S. carriers in 2026–2027, a single unmasked minor speeding ticket (1–14 mph over) raises auto insurance premiums by 18% to 30% per year for 36 months, totaling $1,200 to $2,400+ on a standard policy. Major violations (15+ mph over) or North Carolina SDIP points can trigger 35% to 80% hikes.",
  },
  {
    question: "Why is a $35 California speeding ticket $238 at checkout?",
    answer:
      "California adds mandatory state and county penalty assessments under the Penal Code and Government Code that multiply a $35 base fine by ~4.5x–6.8x, plus an unmasked NOTS point strips the statutory 20% Proposition 103 Good Driver Discount.",
  },
];

export default function SpeedingTicketInsuranceCostPage() {
  const citationUrls = SOURCES.map((s) => s.url);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <JsonLd
        data={[
          webApplicationJsonLd({
            name: "Speeding Ticket & 3-Year Insurance Cost Calculator",
            description:
              "Models court fines, statutory penalty assessments, and 3-year cumulative auto insurance premium surcharges across all 51 U.S. jurisdictions for 2026–2027.",
            url: "https://ticketfig.com/calculators/speeding-ticket-insurance-cost/",
            datePublished: "2026-01-15",
            dateModified: "2026-12-17",
            citation: citationUrls,
          }),
          articleJsonLd({
            headline: "Speeding Ticket & 3-Year Insurance Cost Calculator & Statutory Guide (2026–2027)",
            description:
              "2026–2027 actuarial walkthrough and 51-jurisdiction comparison of court penalty multipliers, traffic school masking, and 36-month auto insurance surcharges.",
            url: "https://ticketfig.com/calculators/speeding-ticket-insurance-cost/",
            datePublished: "2026-01-15",
            dateModified: "2026-12-17",
            citation: citationUrls,
          }),
          breadcrumbJsonLd([
            { name: "Home", url: "https://ticketfig.com/" },
            { name: "Insurance Cost Calculator", url: "https://ticketfig.com/calculators/speeding-ticket-insurance-cost/" },
          ]),
          faqJsonLd(FAQS),
        ]}
      />

      <div className="space-y-2.5 no-print">
        <div className="text-xs font-semibold text-slate-500">
          <Link href="/" className="hover:text-[#0f2747]">Home</Link> / Calculators / 3-Year Insurance Surcharge
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0f2747] tracking-tight">
          Speeding Ticket &amp; 3-Year Insurance Cost Calculator (2026–2027)
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          The printed fine is only the tip of the iceberg. Audit court assessments, state DMV surcharges,
          and 36-month insurance exposure below, then compare options in our{" "}
          <Link href="/calculators/fight-vs-pay-roi/" className="text-[#059669] font-semibold underline underline-offset-2 hover:text-[#0f2747]">
            Fight vs. Pay 3-Year ROI Simulator
          </Link>{" "}
          and{" "}
          <Link href="/calculators/license-points-calculator/" className="text-[#059669] font-semibold underline underline-offset-2 hover:text-[#0f2747]">
            DMV License Points Tracker
          </Link>
          .
        </p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
          <span>
            By{" "}
            <Link href="/about/#author-daniel-mercer" className="font-bold text-[#0f2747] hover:underline">
              Daniel Mercer
            </Link>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Reviewed by{" "}
            <Link href="/about/#reviewer-elena-rostova" className="font-bold text-[#0f2747] hover:underline">
              Elena Rostova, J.D.
            </Link>
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-bold text-[#059669]">Updated: Dec 17, 2026</span>
          <span aria-hidden="true">·</span>
          <Link href="/editorial-policy/" className="text-slate-500 hover:text-[#0f2747] underline underline-offset-2">
            Editorial Standards
          </Link>
        </div>
        <StatutoryAuditStamp auditedDate="Dec 17, 2026" />
      </div>

      <SpeedingTicketCostCalculator />

      <div className="no-print bg-white border-2 border-[#0f2747]/15 rounded-2xl p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#059669]">
            2026–2027 Fight-vs-Pay Defense Kit
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold text-[#0f2747]">
            Avoid 3 Years of Auto Insurance Surcharges
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Unlock editable .docx Written Declaration &amp; radar calibration discovery templates to challenge your ticket before conviction ($9.90 one-time).
          </p>
        </div>
        <a
          href="https://mail.lianu.com/api/creem/checkout?pid=prod_7T5pRdrGrJugfSOB1sXZfb&src=ticketfig_calculators_speeding-ticket-insurance-cost&redirect_url=https%3A%2F%2Fticketfig.com%2Ftoolkits%2F%3Fstatus%3Dsuccess"
          target="_blank"
          rel="noopener noreferrer"
          data-matrix-offer="1"
          data-offer-slot="inline"
          data-offer-id="prod_7T5pRdrGrJugfSOB1sXZfb"
          className="shrink-0 inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 rounded-xl bg-[#c8a24a] hover:bg-amber-400 text-slate-950 text-xs font-extrabold transition"
        >
          Unlock Pro Defense Kit ($9.90) &rarr;
        </a>
      </div>

      {/* 2026-2027 Worked Verification Math Example */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5 no-print">
        <div className="space-y-1">
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-[#059669] text-[11px] font-bold uppercase tracking-wider">
            2026–2027 Worked Verification Math Example
          </span>
          <h2 className="text-xl font-extrabold text-[#0f2747]">
            36-Month Surcharge + Expected Value (EV) Walkthrough (2026–2027 Cycle)
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed max-w-4xl">
            Example: In the 2026–2027 rating cycle, a California driver paying <strong>$2,400/yr</strong> for
            auto insurance receives a minor speeding citation (+13 mph, <strong>CVC § 22349</strong>) with a{" "}
            <strong>$35</strong> statutory base fine:
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 space-y-1">
            <div className="font-bold text-rose-900">1. Pay Outright (36-Mo Exposure)</div>
            <div className="text-lg font-extrabold text-rose-700">$1,894 Total Exposure</div>
            <p className="text-rose-800/90 leading-relaxed">
              Court bail: $35 base + assessments (~6.8x effective) = <strong>$238</strong>. Insurance hike
              (+23%/yr for 36 mos via Prop 103 Good Driver loss): $2,400 × 23% × 3 yrs = <strong>$1,656</strong>.
              Total if paid = <strong>$1,894</strong>.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-1">
            <div className="font-bold text-amber-900">2. Traffic School Fallback (CVC § 42005)</div>
            <div className="text-lg font-extrabold text-amber-800">$423 Total Cost</div>
            <p className="text-amber-900/90 leading-relaxed">
              $238 court bail + $65 traffic school admin/tuition + $120 time value = <strong>$423</strong>{" "}
              (confidentially masks 1 NOTS point, saving <strong>$1,471</strong> vs. paying outright).
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#0f2747] text-white border border-slate-800 space-y-1">
            <div className="font-bold text-[#c8a24a]">3. Written Declaration EV (45% Win)</div>
            <div className="text-lg font-extrabold text-white">$233 Expected Cost</div>
            <p className="text-slate-300 leading-relaxed">
              EV = (1 − 0.45) × $423 = <strong>$233</strong> (45% chance of $0 dismissal; 55% fallback to
              traffic school). Net expected savings: <strong>$1,661</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* 2026-2027 State Comparison Table */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4 no-print">
        <div className="space-y-1">
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#0f2747]/10 text-[#0f2747] text-[11px] font-bold uppercase tracking-wider">
            2026–2027 Statutory Benchmark Matrix
          </span>
          <h2 className="text-xl font-extrabold text-[#0f2747]">
            2026–2027 Speeding Ticket Fine vs. 3-Year Auto Insurance Surcharge Comparison
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-4xl">
            Comparison for a clean-record driver carrying a $2,400/yr full-coverage policy cited for a
            first-offense 11–15 mph over-the-limit violation (see all 51 jurisdictions in our{" "}
            <Link href="/research/2026-50-state-speeding-ticket-insurance-hike-index/" className="text-[#059669] font-semibold underline underline-offset-2">
              2026 50-State Insurance Hike Index
            </Link>
            ).
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b-2 border-slate-200 bg-slate-50 text-[#0f2747]">
                <th className="py-3 px-3 font-bold">State &amp; Controlling Statute</th>
                <th className="py-3 px-3 font-bold">Court Fine + Assessments</th>
                <th className="py-3 px-3 font-bold">DMV / Insurance Pts</th>
                <th className="py-3 px-3 font-bold">36-Mo Insurance Hike</th>
                <th className="py-3 px-3 font-bold">Total 3-Yr Pay Cost</th>
                <th className="py-3 px-3 font-bold">2026–2027 Masking / Defense Lever</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              <tr>
                <td className="py-3 px-3 font-semibold text-[#0f2747]">California (CVC § 22349 / § 42005)</td>
                <td className="py-3 px-3">$238–$367</td>
                <td className="py-3 px-3">1 NOTS pt</td>
                <td className="py-3 px-3">+$1,656–$1,944 (Prop 103 loss)</td>
                <td className="py-3 px-3 font-bold text-rose-700">$1,894–$2,311</td>
                <td className="py-3 px-3">TR-205 Written Declaration + Traffic School fallback</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-semibold text-[#0f2747]">New York (VTL § 1180 / § 1199)</td>
                <td className="py-3 px-3">$188–$393 (+$300 DRA at 6 pts)</td>
                <td className="py-3 px-3">4 DMV pts (11–20 over)</td>
                <td className="py-3 px-3">+$1,728–$2,448</td>
                <td className="py-3 px-3 font-bold text-rose-700">$1,916–$3,141</td>
                <td className="py-3 px-3">0-pt VTL § 1201(a) plea (outside NYC TVB)</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-semibold text-[#0f2747]">North Carolina (G.S. § 58-36-65 SDIP)</td>
                <td className="py-3 px-3">$213–$263</td>
                <td className="py-3 px-3">3 DMV / 1–2 SDIP pts</td>
                <td className="py-3 px-3">+$2,160–$3,240 (+30%–45% SDIP)</td>
                <td className="py-3 px-3 font-bold text-rose-700">$2,373–$3,503</td>
                <td className="py-3 px-3">Improper Equipment (G.S. § 20-122) or 3-yr PJC</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-semibold text-[#0f2747]">Texas (CCP Ch. 45A (Art. 45A.351 et seq.) / HB 2048)</td>
                <td className="py-3 px-3">$210–$334</td>
                <td className="py-3 px-3">0 DMV pts (CLUE hit)</td>
                <td className="py-3 px-3">+$1,440–$2,016</td>
                <td className="py-3 px-3 font-bold text-rose-700">$1,650–$2,350</td>
                <td className="py-3 px-3">Driving Safety Course (DSC) / Deferred Disposition</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-semibold text-[#0f2747]">Florida (F.S. § 318.14(9) / § 322.27)</td>
                <td className="py-3 px-3">$204–$279</td>
                <td className="py-3 px-3">3–4 FLHSMV pts</td>
                <td className="py-3 px-3">+$1,584–$2,160</td>
                <td className="py-3 px-3 font-bold text-rose-700">$1,788–$2,439</td>
                <td className="py-3 px-3">BDI Traffic School election (withholds adjudication)</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-semibold text-[#0f2747]">Virginia (Va. Code § 46.2-870 / -862)</td>
                <td className="py-3 px-3">$147–$250+ (misdemeanor at 20+)</td>
                <td className="py-3 px-3">4–6 VA DMV pts</td>
                <td className="py-3 px-3">+$1,800–$3,456</td>
                <td className="py-3 px-3 font-bold text-rose-700">$1,947–$3,706</td>
                <td className="py-3 px-3">Calibration evidence + local counsel reduction</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Official .gov & Federal Sources */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4 no-print">
        <h2 className="text-lg font-extrabold text-[#0f2747]">
          Official 2026–2027 Statutory &amp; Federal Data Sources
        </h2>
        <p className="text-xs sm:text-sm text-slate-600">
          All state penalty multipliers, DMV point cliffs, and insurance surcharge benchmarks in this
          calculator are cross-checked against primary government statutes, state court schedules, and
          federal transportation and CPI publications:
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {SOURCES.map((src) => (
            <li key={src.url} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#0f2747] hover:text-[#059669] underline underline-offset-2"
              >
                {src.label} ↗
              </a>
              <p className="text-slate-600 leading-relaxed">{src.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 no-print">
        <h2 className="text-lg font-bold text-[#0f2747]">Frequently Asked Questions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FAQS.map((f) => (
            <div key={f.question} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <h3 className="text-sm font-bold text-[#0f2747]">{f.question}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{f.answer}</p>
            </div>
          ))}
        </div>
      </section>
    
      <figure className="my-8 mx-auto w-full max-w-4xl">
        <img
          src="/charts/ticketfig_3yr_insurance_hike.webp"
          alt="3-year auto insurance premium hike after a speeding ticket chart"
          width={1200}
          height={675}
          loading="lazy"
          className="w-full h-auto rounded-xl border border-slate-200 bg-white"
        />
        <figcaption className="mt-2 text-center text-xs text-slate-500">Estimated 3-year cumulative insurance surcharge following a speeding violation.</figcaption>
      </figure>

      <section data-matrix-preview="1" className="my-8 rounded-xl border border-slate-200 bg-slate-50/80 p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">Optional Editable Workbook · 2027 Preview</p>
        <h2 className="mt-1 text-lg font-bold text-slate-900">Fight vs. Pay: 3-Year Insurance Impact & Court ROI Sheet</h2>
        <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">Compare court fees, traffic school costs, and 36-month insurance surcharges side by side before deciding whether to contest or pay your citation.</p>
        <figure className="mt-4">
          <img
            src="/previews/ticketfig_Fight_vs_Pay_3Yr_ROI_2027_preview_1200.webp"
            alt="Preview of the 2027 Fight vs Pay 3-Year Traffic Ticket ROI spreadsheet"
            width={1200}
            height={675}
            loading="lazy"
            className="w-full max-w-2xl h-auto rounded-lg border border-slate-200 bg-white shadow-sm"
          />
          <figcaption className="mt-2 text-xs text-slate-500">
            Preview of the optional editable 2027 workbook. Free .gov forms stay free; optional toolkit includes a 14-day full refund guarantee.
          </figcaption>
        </figure>
      </section>

</div>
  );
}
