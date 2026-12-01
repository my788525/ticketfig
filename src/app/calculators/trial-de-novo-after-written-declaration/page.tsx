import type { Metadata } from "next";
import Link from "next/link";
import TrialDeNovoCalculator from "@/components/calculators/TrialDeNovoCalculator";
import StatutoryAuditStamp from "@/components/StatutoryAuditStamp";
import { JsonLd, webApplicationJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Lost Trial by Written Declaration? 20-Day Trial de Novo & Traffic School Calculator",
  description:
    "Calculate your exact 20-day Form TR-220 Trial de Novo deadline under California CVC § 40902(d), understand clean-slate reset & officer-no-show odds, and copy a polite judge traffic school request.",
  alternates: {
    canonical: "/calculators/trial-de-novo-after-written-declaration/",
  },
};

const FAQS = [
  {
    question: "How many days do I have to file a Trial de Novo (Form TR-220) in California?",
    answer:
      "Under California Vehicle Code § 40902(d) and California Rules of Court, Rule 4.210(b)(7), you have 20 calendar days from the date the clerk mails the Form TR-215 Notice of Decision to file Form TR-220 requesting a Trial de Novo.",
  },
  {
    question: "Does a Trial de Novo hurt my chances or increase my fine?",
    answer:
      "No. A Trial de Novo completely vacates the written declaration decision and starts a brand-new court trial. The citing officer must appear in person to testify; if the officer does not appear, the ticket is typically dismissed.",
  },
  {
    question: "Can I still ask for Traffic School at a Trial de Novo?",
    answer:
      "Yes, for most 1-point non-commercial infractions if you have not attended traffic school within the past 18 months. While the clerk cannot grant traffic school after a TR-215 guilty finding, the judge or commissioner at your Trial de Novo has discretion to grant Traffic Violator School under CVC § 42005.",
  },
];

export default function TrialDeNovoAfterWrittenDeclarationPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <JsonLd
        data={[
          webApplicationJsonLd({
            name: "20-Day Trial de Novo & Traffic School Rescue Calculator (CA CVC § 40902)",
            description:
              "Calculates exact 20-day Form TR-220 Trial de Novo filing deadlines after losing a California Trial by Written Declaration and provides a polite judge traffic school request script.",
            url: "https://ticketfig.com/calculators/trial-de-novo-after-written-declaration/",
          }),
          breadcrumbJsonLd([
            { name: "Home", url: "https://ticketfig.com/" },
            {
              name: "Trial de Novo Calculator",
              url: "https://ticketfig.com/calculators/trial-de-novo-after-written-declaration/",
            },
          ]),
          faqJsonLd(FAQS),
        ]}
      />

      <div className="space-y-2 no-print">
        <div className="text-xs font-semibold text-slate-500">
          <Link href="/" className="hover:text-[#0f2747]">
            Home
          </Link>{" "}
          / Calculators / Trial de Novo (CVC § 40902)
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0f2747] tracking-tight">
          Lost Trial by Written Declaration? 20-Day Trial de Novo &amp; Traffic School Rescue
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl">
          Calculate your exact 20-day Form TR-220 deadline under California CVC § 40902(d), see how a
          clean-slate Trial de Novo resets your case, and copy a polite judge request for Traffic School.
        </p>
        <StatutoryAuditStamp />
      </div>

      <TrialDeNovoCalculator />

      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 no-print">
        <h2 className="text-lg font-bold text-[#0f2747]">Frequently Asked Questions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {FAQS.map((f) => (
            <div key={f.question} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <h3 className="text-sm font-bold text-[#0f2747]">{f.question}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{f.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
