import type { Metadata } from "next";
import Link from "next/link";
import ResearchIndexTable from "@/components/ResearchIndexTable";
import ResearchVisuals from "@/components/ResearchVisuals";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title:
    "2026 50-State Speeding Ticket Insurance Hike Index & Point Thresholds | TicketFig",
  description:
    "2026–2027 empirical study of 3-year auto insurance premium surcharges, statutory base fines, and license point suspension thresholds across all 50 US states.",
  alternates: {
    canonical:
      "https://ticketfig.com/research/2026-50-state-speeding-ticket-insurance-hike-index/",
  },
  openGraph: {
    title: "2026 50-State Speeding Ticket Insurance Hike Index",
    description:
      "Compare 3-year insurance premium hikes ($1,806 national average) vs. base fines ($238) and DMV point thresholds across all 50 US states.",
    url: "https://ticketfig.com/research/2026-50-state-speeding-ticket-insurance-hike-index/",
    type: "article",
  },
};

export default function ResearchIndexPage() {
  const datasetJsonLd = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "2026 50-State Speeding Ticket Insurance Hike & Point Threshold Index",
    description:
      "State-by-state dataset of statutory speeding ticket base fines, 3-year auto insurance premium surcharge estimates, DMV point assessments, suspension thresholds, and traffic school masking eligibility.",
    url: "https://ticketfig.com/research/2026-50-state-speeding-ticket-insurance-hike-index/",
    datePublished: "2026-01-15",
    dateModified: "2026-12-14",
    license: "https://creativecommons.org/licenses/by/4.0/",
    creator: {
      "@type": "Organization",
      name: "TicketFig Editorial & Actuarial Research",
      url: "https://ticketfig.com",
    },
    distribution: [
      {
        "@type": "DataDownload",
        encodingFormat: "text/csv",
        contentUrl:
          "https://ticketfig.com/research/2026-50-state-speeding-ticket-insurance-hike-index/",
      },
    ],
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://ticketfig.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "2026 50-State Insurance Hike Index",
        item: "https://ticketfig.com/research/2026-50-state-speeding-ticket-insurance-hike-index/",
      },
    ],
  };

  return (
    <main className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <JsonLd data={datasetJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      <div className="max-w-6xl mx-auto space-y-10">
        <header className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-sm">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider text-slate-600 mb-4">
            <span className="bg-blue-50 text-blue-800 px-3 py-1 rounded-full border border-blue-200">
              Empirical Research &bull; 50-State Dataset
            </span>
            <span className="bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full border border-emerald-200">
              Last Verified: December 2026
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            2026 50-State Speeding Ticket Insurance Hike Index &amp; Point Thresholds
          </h1>

          <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-4xl">
            Paying a speeding ticket fine outright is rarely the largest financial
            penalty. Across the United States, a single 11–15 mph over-the-limit
            conviction averages a <strong>$238 statutory base fine</strong>,
            while the resulting <strong>3-year auto insurance premium surcharge averages $1,806</strong>{" "}
            (+24% to +31% depending on state rating laws and carrier tiers). Use
            this 50-state index to compare your state&apos;s true 3-year exposure,
            DMV point thresholds, and traffic school masking rules.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/calculators/speeding-ticket-insurance-cost/"
              className="inline-flex items-center px-5 py-2.5 rounded-lg bg-[#0f2747] text-white font-semibold text-sm hover:bg-slate-800 transition"
            >
              Open 3-Year True Cost Estimator &rarr;
            </Link>
            <Link
              href="/guides/discovery-requests-speeding-tickets-radar-lidar-calibration/"
              className="inline-flex items-center px-5 py-2.5 rounded-lg bg-white text-slate-800 border border-slate-300 font-semibold text-sm hover:bg-slate-50 transition"
            >
              Read Discovery &amp; Radar Calibration Guide
            </Link>
          </div>
        </header>

        <section aria-label="Visualizations">
          <ResearchVisuals />
        </section>

        <section aria-label="50-State Dataset Table">
          <ResearchIndexTable />
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-xl font-bold text-slate-900">
            Methodology &amp; Official Primary Sources
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Base fine figures reflect statutory schedules for a standard first-offense
            11–15 mph speeding violation in non-work, non-school zones. Three-year
            insurance surcharge estimates model a 36-month rating window for a
            clean-record driver carrying full coverage, cross-referenced against
            state Department of Insurance (DOI) filing rules (such as California
            Prop 103 good-driver discount loss and North Carolina Safe Driver
            Incentive Plan tiers).
          </p>
          <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1.5">
            <li>
              <a
                href="https://www.nhtsa.gov/risky-driving/speeding"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 underline hover:text-blue-900"
              >
                National Highway Traffic Safety Administration (NHTSA) — Speeding Enforcement Data
              </a>
            </li>
            <li>
              <a
                href="https://www.iihs.org/topics/speed"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 underline hover:text-blue-900"
              >
                Insurance Institute for Highway Safety (IIHS) — State Speed Limit &amp; Enforcement Laws
              </a>
            </li>
            <li>
              <a
                href="https://content.naic.org/consumer.htm"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 underline hover:text-blue-900"
              >
                National Association of Insurance Commissioners (NAIC) — Auto Rating &amp; Surcharge Guidance
              </a>
            </li>
            <li>
              <a
                href="https://www.aamva.org/topics/driver-license-compact"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 underline hover:text-blue-900"
              >
                American Association of Motor Vehicle Administrators (AAMVA) — Driver License Compact
              </a>
            </li>
          </ul>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-3">Change Log</h2>
          <ul className="space-y-2 text-sm text-slate-700">
            <li>
              <strong>December 14, 2026:</strong> Verified 2026–2027 statutory base
              fines, updated 3-year insurance surcharge benchmarks ($1,806
              national average vs. $238 base fine), added CSV export and
              embeddable SVG decision tree.
            </li>
            <li>
              <strong>January 15, 2026:</strong> Initial publication of the 2026
              50-State Speeding Ticket Insurance Hike Index.
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
