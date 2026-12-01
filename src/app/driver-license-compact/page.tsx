import Link from "next/link";
import type { Metadata } from "next";
import { JsonLd, breadcrumbJsonLd, faqJsonLd } from "@/components/JsonLd";
import DriverLicenseCompactLookup from "@/components/DriverLicenseCompactLookup";
import TableExitStrip from "@/components/TableExitStrip";

export const metadata: Metadata = {
  title: "Driver License Compact (DLC) & Out-of-State Ticket Reciprocity (2026)",
  description:
    "Interactive 51-jurisdiction Driver License Compact (DLC) and Non-Resident Violator Compact (NRVC) lookup. Check State A to State B point transfer risk, written declaration eligibility, and auto insurance hike %.",
  alternates: {
    canonical: "/driver-license-compact/",
  },
};

const DLC_FAQS = [
  {
    question: "Which 5 states are NOT members of the Driver License Compact (DLC)?",
    answer:
      "Georgia (GA), Massachusetts (MA), Michigan (MI), Tennessee (TN), and Wisconsin (WI) are not members of the Driver License Compact. However, federal CDL reporting, bilateral agreements, and private insurer MVR/CLUE checks at policy renewal can still surface out-of-state convictions.",
  },
  {
    question: "What is the difference between the DLC and the Non-Resident Violator Compact (NRVC)?",
    answer:
      "The Driver License Compact (DLC) governs sharing of conviction records and home-state DMV point assessment. The Non-Resident Violator Compact (NRVC) governs failure to pay or appear: if you ignore a ticket in an NRVC state, your home NRVC state suspends your license until you resolve it. Six states are outside the NRVC: AK, CA, MI, MT, OR, and WI.",
  },
  {
    question: "Do out-of-state speeding tickets raise my auto insurance even in a Non-DLC state?",
    answer:
      "Yes, frequently. Even when a Non-DLC home state does not add DMV license points to your driving record, auto insurers query national motor vehicle and CLUE databases at renewal and apply your home state's standard surcharge (+18% to +45% per year over 36–60 months).",
  },
  {
    question: "Can I contest an out-of-state ticket without flying back to court?",
    answer:
      "If the ticketing state allows Trial by Written Declaration (such as California CVC § 40902 or Oregon ORS § 153.080) or mail-in deferral, you can contest or resolve it by mail. Otherwise, hiring local traffic counsel in the ticketing county usually avoids an in-person appearance.",
  },
];

export default function DriverLicenseCompactPage() {
  const datasetJsonLd = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "2026 US Driver License Compact (DLC) & NRVC 51-Jurisdiction Reciprocity Dataset",
    description:
      "51-jurisdiction matrix covering Driver License Compact membership, Non-Resident Violator Compact status, out-of-state DMV point transfer risk, written declaration statutes, and auto insurance surcharge percentages.",
    url: "https://ticketfig.com/driver-license-compact/",
    identifier: "us-dlc-nrvc-reciprocity-2026",
    datePublished: "2026-01-01",
    dateModified: "2026-12-01",
    creator: { "@type": "Organization", name: "TicketFig" },
    publisher: { "@type": "Organization", name: "TicketFig", url: "https://ticketfig.com" },
    spatialCoverage: { "@type": "Place", name: "United States" },
    temporalCoverage: "2026",
  };

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-10 space-y-8">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", url: "https://ticketfig.com/" },
            { name: "Driver License Compact", url: "https://ticketfig.com/driver-license-compact/" },
          ]),
          datasetJsonLd,
          faqJsonLd(DLC_FAQS),
        ]}
      />

      <div className="space-y-3">
        <div className="text-xs font-semibold text-slate-500">
          <Link href="/" className="hover:text-[#0f2747]">Home</Link> / Driver License Compact (DLC)
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0f2747] tracking-tight">
          2026 Driver License Compact (DLC) &amp; Out-of-State Ticket Reciprocity Hub
        </h1>
        <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
          Check whether an out-of-state speeding citation transfers DMV points to your home license, triggers an NRVC suspension hold, qualifies for mail-in Written Declaration, or raises your 3-year auto insurance premium.
        </p>
      </div>

      {/* Key Takeaways Summary Box */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs space-y-2">
        <div className="text-xs font-extrabold uppercase tracking-wider text-[#c8a24a]">
          Key Takeaways
        </div>
        <ul className="text-xs sm:text-sm text-slate-700 space-y-1.5 list-disc pl-5">
          <li>
            <strong>46 DLC Jurisdictions vs. 5 Non-DLC States:</strong> 45 states plus DC participate in the Driver License Compact; <strong>GA, MA, MI, TN, and WI</strong> are non-DLC states.
          </li>
          <li>
            <strong>NRVC Suspension Risk:</strong> 45 jurisdictions enforce the Non-Resident Violator Compact (excluding <strong>AK, CA, MI, MT, OR, WI</strong>), suspending your home license if you miss court or fail to pay.
          </li>
          <li>
            <strong>Insurance Surcharges Still Apply:</strong> Even without DMV point transfer, convictions typically trigger <strong>+18% to +45%/yr</strong> insurance hikes over a 36–60 month lookback.
          </li>
        </ul>
      </div>

      <DriverLicenseCompactLookup />

      <TableExitStrip
        calculationType="dlc_51_state_reciprocity_table"
        summaryData={{
          jurisdictions: 51,
          non_dlc_states: "GA, MA, MI, TN, WI",
          non_nrvc_states: "AK, CA, MI, MT, OR, WI",
        }}
      />

      <section id="faq" className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <h2 className="text-xl font-extrabold text-[#0f2747]">
          Driver License Compact &amp; Out-of-State Ticket FAQs
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {DLC_FAQS.map((f) => (
            <div key={f.question} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <h3 className="text-sm font-bold text-[#0f2747]">{f.question}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{f.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <TableExitStrip
        calculationType="dlc_faq_checklist"
        summaryData={{
          page: "driver-license-compact",
          total_faqs: DLC_FAQS.length,
        }}
      />
    </div>
  );
}
