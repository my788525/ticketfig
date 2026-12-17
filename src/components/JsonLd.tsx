export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.question,
      acceptedAnswer: { '@type': 'Answer', text: it.answer },
    })),
  };
}

export const TICKETFIG_AUTHOR = {
  '@type': 'Person',
  name: 'Daniel Mercer',
  jobTitle: 'Senior Traffic Citation & Auto Insurance Actuarial Analyst',
  url: 'https://ticketfig.com/about/#author-daniel-mercer',
  knowsAbout: [
    'Traffic Citation Economics',
    'State DMV Point Schedules',
    'Auto Insurance Surcharge Modeling',
    'Trial by Written Declaration',
  ],
};

export const TICKETFIG_REVIEWER = {
  '@type': 'Person',
  name: 'Elena Rostova, J.D.',
  jobTitle: 'Statutory & Vehicle Code Compliance Reviewer',
  url: 'https://ticketfig.com/about/#reviewer-elena-rostova',
  knowsAbout: [
    'State Vehicle Codes',
    'NHTSA Speed Measurement Standards',
    'Driver License Compact',
    'Administrative DMV Hearings',
  ],
};

export function webApplicationJsonLd(opts: {
  name: string;
  description: string;
  url: string;
  featureList?: string[];
  citation?: string[];
  datePublished?: string;
  dateModified?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: opts.name,
    description: opts.description,
    url: opts.url,
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Any (browser-based)',
    browserRequirements: 'Modern browser with JavaScript',
    isAccessibleForFree: true,
    ...(opts.datePublished ? { datePublished: opts.datePublished } : {}),
    ...(opts.dateModified ? { dateModified: opts.dateModified } : {}),
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    featureList: opts.featureList || [
      '51-jurisdiction statutory DMV point & surcharge data',
      '3-year cumulative auto insurance surcharge modeling',
      'Written declaration & calibration discovery generator',
      '100% in-browser — zero data uploaded',
    ],
    citation: opts.citation || [
      'https://leginfo.legislature.ca.gov/',
      'https://www.nhtsa.gov/risky-driving/speeding',
      'https://dmv.ny.gov/points-and-penalties/the-new-york-state-driver-point-system',
      'https://www.ncleg.gov/Laws/GeneralStatutes',
    ],
    author: TICKETFIG_AUTHOR,
    reviewedBy: TICKETFIG_REVIEWER,
    publisher: { '@type': 'Organization', name: 'TicketFig', url: 'https://ticketfig.com' },
  };
}

export function articleJsonLd(opts: {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
  citation?: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: opts.headline,
    description: opts.description,
    mainEntityOfPage: opts.url,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
    author: TICKETFIG_AUTHOR,
    reviewedBy: TICKETFIG_REVIEWER,
    publisher: {
      '@type': 'Organization',
      name: 'TicketFig',
      url: 'https://ticketfig.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://ticketfig.com/favicon.svg',
      },
    },
    ...(opts.citation ? { citation: opts.citation } : {}),
  };
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'TicketFig',
    url: 'https://ticketfig.com',
    logo: 'https://ticketfig.com/favicon.svg',
    description:
      'Institutional-grade US traffic ticket, 3-year auto insurance surcharge, and written declaration defense platform covering all 50 states + DC.',
  };
}

export function videoObjectJsonLd(opts: {
  name: string;
  description: string;
  thumbnailUrl: string;
  uploadDate: string;
  embedUrl: string;
  contentUrl: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: opts.name,
    description: opts.description,
    datePublished: opts.uploadDate,
    publisher: {
      '@type': 'Organization',
      name: 'TicketFig',
      logo: {
        '@type': 'ImageObject',
        url: 'https://ticketfig.com/favicon.svg',
      },
    },
  };
}
