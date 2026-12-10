import type { Metadata } from 'next';
import Link from 'next/link';
import DuiPenaltyClient from './DuiPenaltyClient';

const SLUG = 'dui-penalties-by-state';
const PAGE_URL = `https://ticketfig.com/calculators/${SLUG}/`;

export const metadata: Metadata = {
  title: '50-State DUI Penalty, Jail Time & License Suspension Calculator (2026) | TicketFig',
  description:
    'Calculate exact DUI/DWI criminal penalties, mandatory minimum jail times, fines, ignition interlock (IID) requirements, and driver license suspension periods across all 50 US states.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: '50-State DUI Penalty & License Suspension Calculator — TicketFig',
    description: 'Calculate 50-state DUI penalties, jail sentences, and license suspension timelines.',
    url: PAGE_URL,
    type: 'website',
  },
};

export default function DuiPenaltiesPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is the legal Blood Alcohol Concentration (BAC) limit in the United States?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'In all 50 states, the legal BAC limit for non-commercial drivers aged 21 and older is 0.08% (except Utah, where the limit is 0.05%). Commercial drivers (CDL) face a 0.04% limit, and drivers under 21 face zero-tolerance laws ranging from 0.00% to 0.02%.',
        },
      },
      {
        '@type': 'Question',
        name: 'How long will my driver license be suspended for a first-offense DUI?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'License suspension periods vary widely by state: California imposes a 4-to-10 month suspension, Florida imposes 6 to 12 months, Texas imposes 90 to 365 days, and New York imposes a minimum 6-month revocation. Most states allow restricted driving privileges with an Ignition Interlock Device (IID).',
        },
      },
      {
        '@type': 'Question',
        name: 'What is an Ignition Interlock Device (IID) and when is it required?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'An Ignition Interlock Device (IID) is a breathalyzer wired into a vehicle ignition that prevents the engine from starting if alcohol is detected. Over 30 states mandate an IID for all first-time convicted offenders as a prerequisite for hardship or restricted driving permits.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can a first-offense DUI result in mandatory jail time?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Several states (such as Arizona, Tennessee, and Georgia) impose statutory mandatory minimum jail sentences even for first-time offenders with zero prior convictions, especially if aggravated by a high BAC (0.15%+) or the presence of a minor.',
        },
      },
    ],
  };

  return (
    <main className="min-h-screen bg-slate-50 py-10 px-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="space-y-3">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
            <Link href="/" className="hover:underline">Home</Link> /{' '}
            <Link href="/calculators/fight-vs-pay-roi/" className="hover:underline">Calculators</Link> /{' '}
            <span>50-State DUI Penalties</span>
          </nav>
          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
            2026 DMV &amp; Criminal Traffic Reference
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            50-State DUI Penalty, Jail Time &amp; License Suspension Calculator
          </h1>
          <p className="text-slate-600 text-base">
            Look up statutory minimum jail time, fines, Ignition Interlock Device (IID) rules, and administrative DMV license suspension periods by state and offense count.
          </p>
        </div>

        <DuiPenaltyClient />

        <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <h2 className="text-xl font-bold text-slate-900">Related Traffic &amp; License Calculators</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <Link href="/calculators/fight-vs-pay-roi/" className="rounded-xl border border-slate-200 p-4 hover:border-slate-400">
              <div className="font-bold text-slate-900">Fight vs. Pay Ticket ROI Calculator →</div>
              <p className="text-slate-600 mt-1">Compare attorney fees against 3-year insurance premium hikes.</p>
            </Link>
            <Link href="/calculators/license-points-calculator/" className="rounded-xl border border-slate-200 p-4 hover:border-slate-400">
              <div className="font-bold text-slate-900">50-State License Points Calculator →</div>
              <p className="text-slate-600 mt-1">Check DMV point thresholds and suspension triggers by state.</p>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
