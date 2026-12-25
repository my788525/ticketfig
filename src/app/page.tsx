import Link from "next/link";
import type { Metadata } from "next";
import { TICKET_STATUTES_2026 } from "@/data/ticket_statutes_2026";
import { CASE_STUDIES_2026, GUIDES_2026 } from "@/data/cases_and_guides_2026";
import ToolPaywallDossier from "@/components/ToolPaywallDossier";
import HiddenTrapsCallout from "@/components/HiddenTrapsCallout";
import TableExitStrip from "@/components/TableExitStrip";
import HeroQuickEstimator from "@/components/HeroQuickEstimator";
import TicketDecisionTreeSvg from "@/components/TicketDecisionTreeSvg";
import { JsonLd, faqJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: {
    absolute: "Traffic Ticket Point & 3-Year Insurance Cost Calculator (2026–2027)",
  },
  description:
    "51-jurisdiction traffic ticket actuarial workbench (2026–2027 rules). Calculate 3-year auto insurance surcharges, Fight vs. Pay ROI, and DMV points — verify current-year local court standards.",
  alternates: {
    canonical: "/",
  },
};

const CALCULATORS = [
  {
    href: "/calculators/speeding-ticket-insurance-cost/",
    badge: "Primary Workbench",
    title: "3-Year Insurance Surcharge Calculator",
    desc: "Models court fine + statutory penalty assessments + 36-to-72 month auto insurance premium hikes across all 51 jurisdictions.",
  },
  {
    href: "/calculators/fight-vs-pay-roi/",
    badge: "Decision Engine",
    title: "Fight vs. Pay 3-Year ROI Simulator",
    desc: "Compares paying outright vs. Traffic School vs. Written Declaration vs. local counsel on an expected-value basis.",
  },
  {
    href: "/calculators/license-points-calculator/",
    badge: "DMV Risk Audit",
    title: "License Points & Surcharge Tracker",
    desc: "Tracks state DMV point accumulation, suspension cliffs, NY 6-pt DRA ($300+), NJ surcharges, and NC SDIP triggers.",
  },
  {
    href: "/calculators/written-declaration-eligibility/",
    badge: "Defense Generator",
    title: "Written Declaration & Discovery Tool",
    desc: "Verifies mail-in contest eligibility (CVC § 40902, ORS § 153.080) and generates Radar/LiDAR calibration discovery briefs.",
  },
  {
    href: "/calculators/ticket-error-forensics/",
    badge: "Forensic Audit",
    title: "Ticket & Speed-Trap Forensics Auditor",
    desc: "Scores dismissal leverage (0–100), flags Cal. Veh. Code § 40802 speed traps & expired ETS surveys, and builds a courtroom defense outline.",
  },
  {
    href: "/calculators/discovery-calibration-builder/",
    badge: "FOIA & Radar Discovery",
    title: "Written Declaration & Radar/FOIA Discovery Builder",
    desc: "Generates a 5-point pre-trial discovery checklist (Tuning Fork, FCC, POST, ETS, Dashcam) and copyable formal discovery request.",
  },
];

const MATRIX_STATES = ["CA", "TX", "FL", "NY", "IL", "PA", "OH", "GA", "NC", "VA"];

const HOME_FAQS = [
  {
    question: "Which states allow Trial by Written Declaration (mail-in speeding ticket appeal) in 2026?",
    answer:
      "California (CVC § 40902 via Form TR-205) and Oregon (ORS § 153.080) provide full statutory Trial by Written Declaration by mail. Several other states—including Florida (Fla. R. Traf. Ct. 6.340 affidavit in limited counties), Texas (Art. 45A.351 (Ch. 45A) DSC / deferred disposition requests by mail), and Illinois—offer mail-in deferral or mitigation options, while states such as New York, Pennsylvania, Ohio, Georgia, North Carolina, and Virginia generally require an in-person or attorney appearance to contest.",
  },
  {
    question: "How can radar or LiDAR calibration records get a speeding ticket dismissed?",
    answer:
      "Most state evidence codes require the citing agency to prove the speed-measuring device was properly calibrated and operated by a certified officer. In California, CVC § 40802 also requires a current Engineering and Traffic Survey (ETS) within 5–7 years for radar-enforced speed zones, or the speed reading is inadmissible as a prohibited speed trap. Requesting tuning-fork logs, LiDAR calibration certificates, and FCC/POST records in pre-trial discovery frequently results in dismissal or non-moving reductions.",
  },
  {
    question: "How much does a single speeding ticket increase auto insurance over 3 years?",
    answer:
      "Across major U.S. jurisdictions, a minor speeding conviction (1–14 mph over) triggers an average +18% to +30% annual auto insurance surcharge over a 36-month lookback window—costing $1,300 to $2,400+ on a $2,400/year policy, plus state assessments such as New York's $300+ Driver Responsibility Assessment at 6 points.",
  },
  {
    question: "Does Traffic School prevent insurance rate hikes in every state?",
    answer:
      "No. While California (CVC § 42005) and Texas (Art. 45A.351 (Ch. 45A) DSC) mask or dismiss eligible citations so insurers do not see the conviction, states like New York (PIRP) only reduce DMV points without masking the conviction from your MVR, and North Carolina's Safe Driver Incentive Plan (SDIP) imposes mandatory +30% to +45% surcharges unless reduced via Prayer for Judgment Continued (PJC) or improper equipment.",
  },
];

export default function HomePage() {
  const featuredStates = TICKET_STATUTES_2026.filter((s) =>
    ["CA", "NY", "NC", "TX", "FL", "VA", "IL", "NJ"].includes(s.abbr)
  );
  const matrixStates = MATRIX_STATES.map((abbr) =>
    TICKET_STATUTES_2026.find((s) => s.abbr === abbr)
  ).filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <div className="space-y-14 sm:space-y-16 pb-12">
      <JsonLd data={faqJsonLd(HOME_FAQS)} />
      {/* Executive Legal-Brief Hero */}
      <section className="bg-gradient-to-br from-[#0b1120] via-[#111827] to-[#18181b] text-white border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-10 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-amber-500/40 text-amber-400 text-[11px] sm:text-xs font-bold uppercase tracking-wider max-w-full">
              51 U.S. Jurisdictions · 2026 Statutory Schedules
            </div>
            <h1 className="mt-6 text-[28px] sm:text-5xl font-extrabold tracking-tight leading-[1.15] text-white">
              Never Pay a Traffic Ticket Before Auditing Your{" "}
              <span className="text-amber-400">3-Year Insurance Exposure</span>.
            </h1>
            <p className="mt-6 text-zinc-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              A $238 citation routinely triggers $1,650 to $3,200+ in 36-month auto insurance
              surcharges, Good Driver Discount losses, and state DMV assessments. Audit your exact
              state statutes and generate Written Declaration &amp; Calibration Discovery briefs in
              seconds.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-3.5">
              <Link
                href="/wizard/"
                className="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-extrabold text-sm text-center transition shadow-lg shadow-amber-500/15"
              >
                Start 4-Step Defense Wizard →
              </Link>
              <Link
                href="/calculators/speeding-ticket-insurance-cost/"
                className="px-6 py-3.5 rounded-xl bg-zinc-800/90 hover:bg-zinc-700 text-white border border-zinc-700 font-bold text-sm text-center transition"
              >
                Calculate 3-Year Ticket Cost
              </Link>
              <Link
                href="/reports/2026-us-50-state-traffic-ticket-and-radar-appeal-index/"
                className="px-6 py-3.5 rounded-xl bg-zinc-900/90 hover:bg-zinc-800 text-amber-300 border border-amber-500/40 font-bold text-sm text-center transition"
              >
                2026 51-Jurisdiction Research Report
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <HeroQuickEstimator />
            <div className="bg-zinc-950/90 border border-zinc-800 rounded-2xl p-5 sm:p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between gap-2 border-b border-zinc-800 pb-3">
              <span className="text-xs font-mono uppercase tracking-wider text-amber-400">
                2026 Statutory Snapshot
              </span>
              <span className="text-[11px] font-semibold text-emerald-400 shrink-0">Verified .gov Data</span>
            </div>
            <div className="space-y-3.5 text-xs tabular-nums">
              <div className="flex justify-between items-center gap-3 py-1.5 border-b border-zinc-800/80">
                <span className="text-zinc-300 min-w-0">CA 78-in-65 (CVC § 40902)</span>
                <span className="font-bold text-white shrink-0">$1,890 3-Yr Exposure</span>
              </div>
              <div className="flex justify-between items-center gap-3 py-1.5 border-b border-zinc-800/80">
                <span className="text-zinc-300 min-w-0">NC SDIP +1pt / +2pt Hike</span>
                <span className="font-bold text-rose-400 shrink-0">+30% to +45% Mandatory</span>
              </div>
              <div className="flex justify-between items-center gap-3 py-1.5 border-b border-zinc-800/80">
                <span className="text-zinc-300 min-w-0">NY 6-Pt DRA Cliff (VTL § 1199)</span>
                <span className="font-bold text-amber-400 shrink-0">$300+ State Assessment</span>
              </div>
              <div className="flex justify-between items-center gap-3 py-1.5">
                <span className="text-zinc-300 min-w-0">TX HB 2048 Points Repealed</span>
                <span className="font-bold text-emerald-400 shrink-0">DSC / Art. 45A.351 (Ch. 45A) Shield</span>
              </div>
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* Direct Answer Card */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div
          role="region"
          aria-label="Direct Answer"
          className="bg-amber-50/70 border border-amber-200 border-l-4 border-l-amber-600 rounded-xl p-5 sm:p-6"
        >
          <div className="text-xs font-extrabold uppercase tracking-wider text-amber-800 mb-1.5">
            Direct Answer
          </div>
          <p className="text-sm sm:text-base text-slate-900 leading-relaxed">
            A single speeding ticket costs <strong>$1,300 to $2,400+ over 3 years</strong>—not just the $150–$400 court
            fine—because insurers apply an average 18%–30% surcharge for 36 months. Use the 51-state calculators below to
            check whether traffic school, Trial by Written Declaration, or radar discovery can mask the conviction.
          </p>
        </div>
      </section>

      {/* Decision Tree SVG */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <TicketDecisionTreeSvg />
      </section>

      {/* 4 Executive Calculators */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b1120]">
              Executive Defense &amp; Actuarial Workbenches
            </h2>
            <p className="text-sm text-slate-600 mt-1.5">
              100% browser-based · Realistic pre-fills · Printable Briefs &amp; Copyable Discovery Requests
            </p>
          </div>
        </div>

        <Link
          href="/wizard/"
          className="group block bg-gradient-to-r from-[#0b1120] to-[#18181b] text-white border border-zinc-800 hover:border-amber-500/70 rounded-2xl p-6 shadow-md transition"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-amber-500 text-zinc-950">
                Flagship Guided Flow
              </span>
              <h3 className="text-xl font-extrabold text-white group-hover:text-amber-400 transition">
                4-Step Ticket Defense &amp; 3-Year Insurance Decision Wizard
              </h3>
              <p className="text-sm text-zinc-300 max-w-3xl">
                Answer 4 guided questions to generate a free printable 3-Year Insurance Exposure
                Brief and match your exact Traffic School, Written Declaration, or Plea Reduction kit.
              </p>
            </div>
            <div className="shrink-0 px-5 py-3 rounded-xl bg-amber-500 text-zinc-950 text-xs font-extrabold text-center">
              Launch Wizard →
            </div>
          </div>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {CALCULATORS.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="group bg-white border border-slate-200 hover:border-amber-500/70 rounded-2xl p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-zinc-100 text-[#0b1120]">
                  {c.badge}
                </span>
                <h3 className="text-xl font-extrabold text-[#0b1120] group-hover:text-amber-600 transition">
                  {c.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{c.desc}</p>
              </div>
              <div className="text-xs font-bold text-amber-600">Launch Workbench →</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Contextual 3-Trap Survival Check + Inline Offer @ ~35-40% Scroll Depth */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-8">
        <HiddenTrapsCallout />
        <ToolPaywallDossier
          badge="2026 Written Defense & Discovery Kit"
          title="Unlock the Complete 51-State Traffic Defense & Discovery Suite"
          desc="Download editable .docx Written Declarations (TR-205 / ORS § 153.080), Radar & LiDAR Calibration Discovery Requests, and our .xlsx 3-Year ROI Ledger."
          features={[
            "Editable .docx Written Declaration Templates",
            "Radar & LiDAR Calibration Discovery Requests",
            ".xlsx 51-State DMV Point & 3-Yr ROI Ledger",
            "TicketFig Defense Toolkit (Unlocks All Tools)",
          ]}
        />
      </div>

      {/* Featured State Dossiers */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-[#0b1120]">
              51-Jurisdiction Statutory Point &amp; Insurance Dossiers
            </h2>
            <p className="text-sm text-slate-600 mt-1.5">
              Every state DMV point schedule, suspension threshold, traffic school cooldown, and official .gov link.
            </p>
          </div>
          <Link href="/states/" className="text-sm font-bold text-amber-600 hover:underline">
            View All 51 States + DC →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredStates.map((s) => (
            <Link
              key={s.abbr}
              href={`/states/${s.slug}/`}
              className="bg-white border border-slate-200 hover:border-amber-500/70 rounded-xl p-4 shadow-xs transition space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-[#0b1120]">{s.name}</span>
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-zinc-100 text-zinc-700">
                  {s.abbr}
                </span>
              </div>
              <div className="text-xs text-slate-600 tabular-nums">
                Minor Hike: <strong className="text-rose-700">+{s.minorHikePct}%/yr</strong> · Major:{" "}
                <strong className="text-rose-700">+{s.majorHikePct}%/yr</strong>
              </div>
              <div className="text-[11px] text-slate-500 truncate">{s.pointSystemName}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* 2026 State Traffic Ticket Appeal & Written Declaration Matrix */}
      <section id="statutory-matrix" className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-[#0b1120]">
              2026 State Traffic Ticket Appeal &amp; Written Declaration Matrix
            </h2>
            <p className="text-sm text-slate-600 mt-1.5">
              Top 10 U.S. jurisdictions compared by Written Declaration eligibility, controlling appeal statute, DMV points, and 3-year insurance surcharge exposure.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/driver-license-compact/"
              className="text-xs font-bold text-[#0b1120] underline hover:text-amber-600"
            >
              DLC Out-of-State Reciprocity →
            </Link>
            <Link
              href="/calculators/written-declaration-eligibility/"
              className="text-xs font-bold text-[#0b1120] underline hover:text-amber-600"
            >
              Written Declaration Tool →
            </Link>
            <Link
              href="/toolkits/"
              className="text-xs font-bold text-amber-600 hover:underline"
            >
              2026 Defense Toolkits →
            </Link>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse tabular-nums">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[10px]">
                <th className="py-3 px-4">State</th>
                <th className="py-3 px-3">Controlling Statute</th>
                <th className="py-3 px-3">Written Declaration / Mail Appeal</th>
                <th className="py-3 px-3">Minor / Major Pts</th>
                <th className="py-3 px-3">3-Yr Ins. Hike</th>
                <th className="py-3 px-4">Traffic School / Deferral</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {matrixStates.map((s) => (
                <tr key={s.abbr} className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 font-bold text-[#0b1120] whitespace-nowrap">
                    <Link href={`/states/${s.slug}/`} className="hover:text-amber-600 underline decoration-slate-300">
                      {s.name} ({s.abbr})
                    </Link>
                  </td>
                  <td className="py-3 px-3 text-slate-700 font-mono text-[11px]">{s.writtenDeclarationStatute}</td>
                  <td className="py-3 px-3">
                    {s.writtenDeclarationAvailable ? (
                      <span className="inline-block px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">
                        Eligible
                      </span>
                    ) : (
                      <span className="inline-block px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">
                        Court / Counsel
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-3 font-semibold text-slate-800">
                    {s.hasPoints ? `${s.minorPoints} / ${s.majorPoints} pts` : "No Points"}
                  </td>
                  <td className="py-3 px-3 font-bold text-rose-700">
                    +{s.minorHikePct}% to +{s.majorHikePct}%/yr
                  </td>
                  <td className="py-3 px-4 text-slate-600 max-w-xs">{s.trafficSchoolRule}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <TableExitStrip
          calculationType="home_10_state_statutory_matrix"
          summaryData={{
            states_compared: MATRIX_STATES.join(", "),
            table: "2026 State Traffic Ticket Appeal & Written Declaration Matrix",
          }}
        />
      </section>

      {/* Illustrative Defense Scenarios */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-[#0b1120]">Illustrative Defense Scenarios</h2>
            <p className="text-sm text-slate-600 mt-1.5">
              Line-by-line 3-year financial ledgers across California, North Carolina, and New York.
            </p>
          </div>
          <Link href="/cases/" className="text-sm font-bold text-amber-600 hover:underline">
            All Case Studies →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {CASE_STUDIES_2026.map((c) => (
            <Link
              key={c.slug}
              href={`/cases/${c.slug}/`}
              className="bg-white border border-slate-200 hover:border-amber-500/70 rounded-2xl p-6 shadow-xs transition flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-amber-600 uppercase">{c.stateName}</span>
                  <span className="font-extrabold text-[#059669] tabular-nums">{c.netSavings} Saved</span>
                </div>
                <h3 className="text-base font-bold text-[#0b1120] leading-snug">{c.title}</h3>
                <p className="text-xs text-slate-600 line-clamp-3">{c.summary}</p>
              </div>
              <div className="text-xs font-bold text-[#0b1120]">Inspect Full Ledger →</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Deep Guides */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-[#0b1120]">
              Statutory Defense &amp; Actuarial Guides
            </h2>
          </div>
          <Link href="/guides/" className="text-sm font-bold text-amber-600 hover:underline">
            All 6 Guides →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {GUIDES_2026.map((g) => (
            <Link
              key={g.slug}
              href={`/guides/${g.slug}/`}
              className="bg-white border border-slate-200 hover:border-amber-500/70 rounded-xl p-5 transition space-y-2"
            >
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber-600">
                {g.category} · {g.readTime}
              </div>
              <h3 className="text-base font-bold text-[#0b1120] leading-snug">{g.title}</h3>
              <p className="text-xs text-slate-600 line-clamp-2">{g.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Statutory Defense FAQs */}
      <section id="faq" className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-5">
        <h2 className="text-2xl font-extrabold text-[#0b1120]">
          2026 Traffic Ticket Appeal &amp; Written Declaration FAQs
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {HOME_FAQS.map((f) => (
            <div key={f.question} className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
              <h3 className="text-sm font-bold text-[#0b1120]">{f.question}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{f.answer}</p>
            </div>
          ))}
        </div>

        <TableExitStrip
          calculationType="home_faq_checklist"
          summaryData={{
            page: "ticketfig_home",
            faqs: HOME_FAQS.length,
          }}
        />
      </section>

      {/* SSR Citation-Ready Statutory Benchmark Block */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pb-16">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0b1120]">
              2026 Speeding Ticket DMV Points, Suspension Thresholds &amp; 3-Year Insurance Hike Benchmarks
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Across 51 U.S. jurisdictions, a single speeding conviction adds <strong>2 to 6 DMV points</strong>, pushes drivers toward <strong>6 to 15-point suspension thresholds</strong>, and triggers a <strong>3-year auto insurance surcharge of +18% to +55%</strong>. Contesting by written declaration or completing traffic school can prevent points and rate hikes.{' '}
              <Link href="/calculators/license-points-calculator/" className="font-bold text-[#0b1120] underline hover:text-amber-600">
                Calculate your exact state points and 3-year surcharge →
              </Link>
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b-2 border-slate-200 text-[#0b1120]">
                  <th className="py-2.5 pr-4 font-bold">Jurisdiction</th>
                  <th className="py-2.5 pr-4 font-bold">Speeding Points (1–15 / 20+ mph over)</th>
                  <th className="py-2.5 pr-4 font-bold">Suspension Threshold</th>
                  <th className="py-2.5 font-bold">Avg. 3-Year Insurance Hike</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="py-2.5 pr-4 font-semibold text-[#0b1120]">California (VC § 12810)</td>
                  <td className="py-2.5 pr-4">1 pt (1–25 mph) / 2 pts (100+ mph)</td>
                  <td className="py-2.5 pr-4">4 pts in 12 mos (6 in 24)</td>
                  <td className="py-2.5">+22% to +48% ($1,400–$3,100)</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-semibold text-[#0b1120]">New York (VTL § 510)</td>
                  <td className="py-2.5 pr-4">3–4 pts (1–20 mph) / 6–8 pts (21+ mph)</td>
                  <td className="py-2.5 pr-4">11 pts in 18 mos (DRA at 6 pts)</td>
                  <td className="py-2.5">+20% to +45% ($1,350–$2,950)</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-semibold text-[#0b1120]">Florida (Fla. Stat. § 322.27)</td>
                  <td className="py-2.5 pr-4">3 pts (1–15 mph) / 4 pts (16+ mph)</td>
                  <td className="py-2.5 pr-4">12 pts in 12 mos (18 in 18)</td>
                  <td className="py-2.5">+19% to +38% ($1,250–$2,600)</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-semibold text-[#0b1120]">Texas (Transp. Code § 521)</td>
                  <td className="py-2.5 pr-4">Conviction-based (no point surcharge)</td>
                  <td className="py-2.5 pr-4">4 convictions in 12 mos</td>
                  <td className="py-2.5">+18% to +35% ($1,150–$2,300)</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-semibold text-[#0b1120]">Georgia (O.C.G.A. § 40-5-57 points / § 40-6-189 Super Speeder)</td>
                  <td className="py-2.5 pr-4">2 pts (15–18 mph) / 3–6 pts (19+ mph)</td>
                  <td className="py-2.5 pr-4">15 pts in 24 mos</td>
                  <td className="py-2.5">+21% to +42% ($1,300–$2,750)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="pt-2 border-t border-slate-100 text-xs text-slate-600 space-y-1.5">
            <p>
              <strong>3-Year Total Ticket Cost Formula:</strong>{' '}
              <code>Total Exposure = Base Fine + Court Fees + (Annual Auto Premium × Surcharge % × 3 Years)</code>
            </p>
            <p>
              <strong>Primary Data Sources:</strong>{' '}
              <a href="https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/fast-facts/negligent-operator-treatment-system-nots-ffdl-15/" target="_blank" rel="noopener noreferrer" className="underline hover:text-[#0b1120]">
                California DMV NOTS Point System (.gov)
              </a>
              {' · '}
              <a href="https://dmv.ny.gov/points-and-penalties/about-new-york-state-point-system" target="_blank" rel="noopener noreferrer" className="underline hover:text-[#0b1120]">
                New York DMV Point System (.gov)
              </a>
              {' · '}
              <a href="https://www.flhsmv.gov/driver-licenses-id-cards/driver-license-suspensions-revocations/points-point-suspensions/" target="_blank" rel="noopener noreferrer" className="underline hover:text-[#0b1120]">
                Florida FLHSMV Point Suspensions (.gov)
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
