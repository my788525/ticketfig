import type { Metadata } from 'next';
import Link from 'next/link';
import TrafficTicketIndexReportClient from '@/components/reports/TrafficTicketIndexReportClient';
import StatutoryAuditStamp from '@/components/StatutoryAuditStamp';
import { JsonLd, breadcrumbJsonLd } from '@/components/JsonLd';

const PAGE_URL =
  'https://ticketfig.com/reports/2026-us-50-state-traffic-ticket-and-radar-appeal-index/';

export const metadata: Metadata = {
  title: '2026 US 50-State Traffic Ticket & Radar Appeal Index (51 Jurisdictions)',
  description:
    '2026–2027 annual statutory audit of all 51 U.S. jurisdictions: auto insurance surcharge rates, court penalty multipliers, 3-year DMV fees, and Written Declaration eligibility.',
  alternates: {
    canonical: '/reports/2026-us-50-state-traffic-ticket-and-radar-appeal-index/',
  },
  openGraph: {
    title: '2026 US 50-State Traffic Ticket & Radar Appeal Index',
    description:
      'Quantified 51-jurisdiction audit of speeding ticket insurance surcharges, court assessment multipliers, and mail-in Written Declaration rights.',
    url: PAGE_URL,
    type: 'article',
  },
};

const datasetJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Dataset',
  name: '2026 US 50-State Traffic Ticket & Radar Appeal Index',
  description:
    'Statutory audit of 51 U.S. jurisdictions (50 states + District of Columbia) covering DMV demerit point schedules, minor and major speeding insurance surcharge benchmarks, court assessment multipliers, 3-year state DMV surcharges, traffic school masking rules, and Written Declaration eligibility.',
  url: PAGE_URL,
  datePublished: '2026-12-01',
  dateModified: '2026-12-01',
  spatialCoverage: 'United States',
  license: 'https://creativecommons.org/licenses/by/4.0/',
  creator: {
    '@type': 'Organization',
    name: 'TicketFig Legal & Actuarial Research',
    url: 'https://ticketfig.com/',
  },
  distribution: {
    '@type': 'DataDownload',
    encodingFormat: 'text/csv',
    contentUrl: PAGE_URL,
  },
  variableMeasured: [
    'Minor Speeding Insurance Surcharge (%)',
    'Major Speeding Insurance Surcharge (%)',
    'Statutory Court Assessment Multiplier',
    '3-Year State DMV Surcharge (USD)',
    'Written Declaration Availability',
    'MVR Lookback Window (Months)',
  ],
};

const KEY_FINDINGS = [
  {
    label: '1. Insurance Surcharge Spread',
    stat: '+21.7% / +34.4%',
    body: 'Across 51 jurisdictions, a minor speeding conviction (1–14 mph over) carries a mean +21.7% annual auto insurance surcharge, rising to +34.4% for major violations (15–29+ mph over). North Carolina leads the nation at +30% minor and +80% major under its statutory Safe Driver Incentive Plan (N.C.G.S. § 58-36-65), followed by Louisiana (+26% / +40%) and Michigan (+26% / +42%).',
  },
  {
    label: '2. Statutory Assessment Multipliers',
    stat: 'Up to 4.50x',
    body: 'Base statutory fines severely understate total court liability. California (4.50x), North Carolina (4.50x), Alabama (4.20x), Kentucky (3.40x), and Pennsylvania (3.30x) apply statutory penalty assessments and court surcharges that multiply a $35–$100 base fine by 3.3x to 4.5x before insurance effects are counted.',
  },
  {
    label: '3. Mail-In Written Declaration Gap',
    stat: '15 of 51 (29.4%)',
    body: 'Only 15 jurisdictions (29.4%) provide a statutory Trial by Written Declaration, Trial by Affidavit, or structured mail/online deferral (including CA, OR, WA, HI, DC, FL, NY outside NYC TVB, NJ, CT, and TX). The remaining 36 jurisdictions (70.6%) require an in-person court hearing or retained local counsel to contest.',
  },
  {
    label: '4. Direct 3-Year DMV Point Surcharges',
    stat: '$200 to $450',
    body: 'Three states impose direct multi-year state DMV or statutory surcharges on top of court fines and private insurer hikes: New Jersey ($450 over 3 years at 6 MVC points), New York ($300+ Driver Responsibility Assessment at 6 points under VTL § 1199), and Georgia ($200 Super Speeder fee).',
  },
  {
    label: '5. Lookback & Point-Scale Asymmetry',
    stat: '36 mo vs. 60 mo',
    body: 'While 40 jurisdictions (78.4%) enforce numeric DMV demerit point systems and 11 (21.6%) operate without numeric point scales, 45 jurisdictions (88.2%) permit some form of traffic school or deferral. Massachusetts is the sole state enforcing a 60-month standard MVR insurer lookback window rather than 36 months.',
  },
];

export default function TrafficTicketAnnualReportPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <JsonLd
        data={[
          datasetJsonLd,
          breadcrumbJsonLd([
            { name: 'Home', url: 'https://ticketfig.com/' },
            {
              name: '2026 Traffic Ticket & Radar Appeal Index',
              url: PAGE_URL,
            },
          ]),
        ]}
      />

      {/* Executive Header */}
      <header className="bg-gradient-to-br from-[#0b1120] via-[#111827] to-[#18181b] text-white rounded-3xl p-7 sm:p-10 border border-zinc-800 shadow-xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-400 text-[11px] font-mono font-bold uppercase tracking-wider">
            2026–2027 ANNUAL DATA RESEARCH REPORT · 51 JURISDICTIONS
          </span>
          <span className="text-xs font-mono text-zinc-400">
            Published: December 2026 · Dataset: TICKET_STATUTES_2026
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] text-white">
          2026 US 50-State Traffic Ticket &amp; Radar Appeal Index
        </h1>

        <p className="text-base sm:text-lg text-zinc-200 leading-relaxed max-w-4xl">
          Across all <strong className="text-white">51 U.S. jurisdictions</strong> (50 states +
          D.C.), a single minor speeding conviction (1–14 mph over) triggers an average{' '}
          <strong className="text-amber-400">+21.7% annual auto insurance surcharge</strong> (rising
          to <strong className="text-amber-400">+34.4%</strong> for 15–29+ mph over), while{' '}
          <strong className="text-white">36 of 51 jurisdictions (70.6%)</strong> omit general
          mail-in Trial by Written Declaration—requiring physical appearance or retained counsel.
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-4">
            <div className="text-[11px] font-mono uppercase text-zinc-400">Jurisdictions Audited</div>
            <div className="text-2xl font-extrabold text-white mt-1 tabular-nums">51</div>
            <div className="text-xs text-zinc-400 mt-0.5">50 States + D.C.</div>
          </div>
          <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-4">
            <div className="text-[11px] font-mono uppercase text-zinc-400">Mean Minor / Major Hike</div>
            <div className="text-2xl font-extrabold text-amber-400 mt-1 tabular-nums">
              +21.7% / +34.4%
            </div>
            <div className="text-xs text-zinc-400 mt-0.5">Annual MVR surcharge</div>
          </div>
          <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-4">
            <div className="text-[11px] font-mono uppercase text-zinc-400">Mail-In Contest Rights</div>
            <div className="text-2xl font-extrabold text-emerald-400 mt-1 tabular-nums">
              15 / 51 (29.4%)
            </div>
            <div className="text-xs text-zinc-400 mt-0.5">Written Decl. / Affidavit</div>
          </div>
          <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-4">
            <div className="text-[11px] font-mono uppercase text-zinc-400">Peak Court Multiplier</div>
            <div className="text-2xl font-extrabold text-rose-400 mt-1 tabular-nums">4.50x</div>
            <div className="text-xs text-zinc-400 mt-0.5">CA &amp; NC statutory add-ons</div>
          </div>
        </div>
      </header>

      <StatutoryAuditStamp />

      {/* Key Findings */}
      <section className="space-y-5">
        <div className="space-y-1">
          <div className="text-xs font-mono uppercase tracking-wider text-amber-600 font-bold">
            EXECUTIVE AUDIT SUMMARY
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b1120]">
            Five Key Findings from the 2026 Statutory Dataset
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {KEY_FINDINGS.map((f) => (
            <article
              key={f.label}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#0f2747] uppercase tracking-wide">
                  {f.label}
                </span>
                <span className="text-xs font-mono font-extrabold px-2.5 py-1 rounded-full bg-amber-100 text-amber-900">
                  {f.stat}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{f.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Chart + 51-Jurisdiction Table + CSV Export */}
      <TrafficTicketIndexReportClient />

      {/* 3 Worked Case Studies */}
      <section className="space-y-5">
        <div className="space-y-1">
          <div className="text-xs font-mono uppercase tracking-wider text-amber-600 font-bold">
            WORKED STATUTORY CASE STUDIES
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b1120]">
            Three Corridor Audits: Fine Multipliers vs. Appeal Leverage
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <article className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3 shadow-sm">
            <div className="text-xs font-mono font-bold text-amber-700 uppercase">
              Case Study 1 · California (I-5 / US-101)
            </div>
            <h3 className="text-lg font-extrabold text-[#0b1120]">
              78 mph in 65 mph Zone: CVC § 40902 &amp; Prop 103
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              A $35–$70 base fine is multiplied by California&apos;s{' '}
              <strong>4.50x statutory penalty assessment</strong> to roughly $238. An unmasked
              1-point NOTS conviction removes the mandatory 20% Prop 103 Good Driver Discount and
              triggers a <strong>+24% minor insurance hike</strong> over 36 months.
            </p>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs text-slate-700 space-y-1">
              <div>
                <strong>Primary Defense:</strong> File Form TR-205 (Trial by Written Declaration,
                Cal. Veh. Code § 40902) + request Engineering &amp; Traffic Survey (CVC § 40802).
              </div>
              <div>
                <strong>Fallback:</strong> Trial de Novo (TR-220) or CVC § 42005 confidential
                traffic school masking (once per 18 months).
              </div>
            </div>
          </article>

          <article className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3 shadow-sm">
            <div className="text-xs font-mono font-bold text-rose-700 uppercase">
              Case Study 2 · North Carolina (I-85 / I-40)
            </div>
            <h3 className="text-lg font-extrabold text-[#0b1120]">
              16+ mph Over: Mandatory +80% SDIP Surcharge
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              North Carolina pairs a <strong>4.50x court cost multiplier</strong> ($50–$250 base)
              with the strictest statutory insurance matrix in the U.S.: under{' '}
              <strong>N.C.G.S. § 58-36-65 (SDIP)</strong>, a single major speeding conviction
              assigns 4 SDIP points and a mandatory <strong>+80% 3-year premium surcharge</strong>.
            </p>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs text-slate-700 space-y-1">
              <div>
                <strong>Primary Defense:</strong> No mail-in Written Declaration exists; retain local
                counsel to appear without the driver and negotiate Improper Equipment.
              </div>
              <div>
                <strong>Fallback:</strong> Prayer for Judgment Continued (PJC), available once every
                3 years per household to avoid SDIP points.
              </div>
            </div>
          </article>

          <article className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3 shadow-sm">
            <div className="text-xs font-mono font-bold text-[#0f2747] uppercase">
              Case Study 3 · New York (NYC TVB vs. Upstate)
            </div>
            <h3 className="text-lg font-extrabold text-[#0b1120]">
              21+ mph Over: Instant $300 NY DRA Cliff
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              In New York, 21–30 mph over carries <strong>6 DMV points</strong> on a single
              citation, immediately triggering the <strong>$300 Driver Responsibility Assessment</strong>{' '}
              (N.Y. VTL § 1199) alongside a +36% major insurance surcharge.
            </p>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs text-slate-700 space-y-1">
              <div>
                <strong>Outside NYC TVB:</strong> Mail-in Not Guilty plea (VTL § 1806) enables
                prosecutor plea-by-mail reductions to 0-point parking/equipment violations.
              </div>
              <div>
                <strong>Inside NYC TVB:</strong> Zero plea bargaining is permitted; motorists must
                contest at a hearing using radar/LiDAR calibration discovery.
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Methodology & Scope Boundary */}
      <section className="bg-slate-900 text-slate-200 rounded-2xl p-6 sm:p-8 border border-slate-800 space-y-4">
        <div className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold">
          METHODOLOGY &amp; SCOPE BOUNDARY NOTE
        </div>
        <h2 className="text-xl sm:text-2xl font-extrabold text-white">
          Data Sources, Actuarial Assumptions &amp; Exclusions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm text-slate-300 leading-relaxed">
          <div className="space-y-2">
            <p>
              <strong>Primary Statutory Sources:</strong> All 51 jurisdiction records in{' '}
              <code>TICKET_STATUTES_2026</code> are compiled from official state DMV, DOT, and
              legislative code schedules (including Cal. Veh. Code, N.Y. VTL, N.C.G.S., Tex. Transp.
              Code, N.J.S.A., and ORS).
            </p>
            <p>
              <strong>Actuarial Benchmarks:</strong> Minor (1–14 mph over) and major (15–29+ mph
              over) insurance hike percentages represent 2026 non-commercial passenger vehicle
              benchmarks over each state&apos;s standard MVR lookback window (36 months in 50
              jurisdictions; 60 months in Massachusetts).
            </p>
          </div>
          <div className="space-y-2">
            <p>
              <strong>Scope Boundaries:</strong> This index models non-commercial Class C passenger
              speeding citations. It excludes commercial driver&apos;s license (CDL / 49 CFR Part
              383) disqualifications, DUI/DWI offenses, reckless driving criminal misdemeanors, and
              automated camera citations where points do not attach.
            </p>
            <p>
              <strong>Legal Disclaimer:</strong> TicketFig publishes statutory and actuarial
              research for informational auditing only and does not provide legal representation.
              Verify local municipal court rules prior to filing.
            </p>
          </div>
        </div>
        <div className="pt-2 flex flex-wrap gap-3">
          <Link
            href="/wizard/"
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-extrabold text-xs transition"
          >
            Run 4-Step Defense Wizard →
          </Link>
          <Link
            href="/calculators/written-declaration-eligibility/"
            className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700 font-bold text-xs transition"
          >
            Check Written Declaration Eligibility
          </Link>
        </div>
      </section>
    </div>
  );
}
