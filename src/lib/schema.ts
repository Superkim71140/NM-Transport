/**
 * src/lib/schema.ts
 *
 * Reusable server-side JSON-LD builders. Everything here is plain data so it can
 * be embedded with a native <script type="application/ld+json"> tag during SSR —
 * never hydrated from the client.
 *
 * Entity discipline:
 *  - There is exactly ONE organization entity: SITE_URL/#organization
 *  - Every other node references it via { "@id": ORGANIZATION_ID }
 *  - No node re-declares a postal address, telephone or logo
 */

import {
  LOGO_ID,
  ORGANIZATION_ID,
  POSTAL_ADDRESS_NODE,
  REGISTERED_GEO,
  SAME_AS,
  SITE,
  SITE_URL,
  WEBSITE_ID,
  absoluteUrl,
  buildAreaServedNodes,
} from '../data/site-config';

export type JsonLdNode = Record<string, unknown>;

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BreadcrumbItem {
  name: string;
  /** Path (e.g. "/service/moving") or absolute URL */
  item: string;
}

/** The single canonical organization + website @graph used site-wide. */
export function buildGlobalGraph(): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@graph': [organizationNode(), websiteNode(), logoNode()],
  };
}

export function organizationNode(): JsonLdNode {
  return {
    '@type': ['MovingCompany', 'LocalBusiness'],
    '@id': ORGANIZATION_ID,
    name: SITE.name,
    legalName: SITE.legalName,
    alternateName: ['N&M18', 'เอ็นแอนด์เอ็ม 18 ทรานสปอร์ต', 'NM18 Transport'],
    description:
      'N&M18 TRANSPORT ให้บริการรถกระบะตู้ทึบรับจ้างและรถ 4 ล้อใหญ่ ย้ายบ้าน ย้ายคอนโด ย้ายหอพัก ขนส่งมอเตอร์ไซค์-บิ๊กไบค์ รับส่งสัตว์เลี้ยง Pet Taxi และขนส่งสินค้าโรงงาน พาเลท เครื่องจักร ครอบคลุมฝั่งธนบุรี กรุงเทพมหานคร ปทุมธานี นนทบุรี ชลบุรี ระยอง และเส้นทางต่างจังหวัดทั่วไทย',
    url: SITE_URL,
    telephone: SITE.phoneE164,
    priceRange: SITE.priceRange,
    currenciesAccepted: SITE.currency,
    paymentAccepted: 'เงินสด, โอนเงินผ่านธนาคาร',
    image: absoluteUrl(SITE.ogImage),
    // Reference only — the single ImageObject definition for #logo is emitted
    // by logoNode() in the same @graph. Declaring it inline here as well would
    // produce two nodes with the same @id, which validators (correctly) reject.
    logo: { '@id': LOGO_ID },
    address: POSTAL_ADDRESS_NODE,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: REGISTERED_GEO.latitude,
      longitude: REGISTERED_GEO.longitude,
    },
    hasMap: `https://maps.google.com/?q=${REGISTERED_GEO.latitude},${REGISTERED_GEO.longitude}`,
    areaServed: buildAreaServedNodes(),
    sameAs: [...SAME_AS],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '00:00',
      closes: '23:59',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: SITE.phoneE164,
        contactType: 'customer service',
        areaServed: 'TH',
        availableLanguage: ['th', 'en'],
        hoursAvailable: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Sunday',
          ],
          opens: '00:00',
          closes: '23:59',
        },
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'บริการขนย้ายและขนส่งของ N&M18 TRANSPORT',
      itemListElement: [
        offerCatalogItem('บริการย้ายบ้าน ย้ายคอนโด ย้ายหอพัก', '/service/moving'),
        offerCatalogItem('บริการขนส่งมอเตอร์ไซค์และบิ๊กไบค์', '/service/moto'),
        offerCatalogItem('บริการรับส่งสัตว์เลี้ยง Pet Taxi', '/service/pets'),
        offerCatalogItem('บริการขนส่งสินค้าโรงงาน พาเลท และเครื่องจักร', '/service/cargo'),
        offerCatalogItem('บริการขนย้ายเส้นทางต่างจังหวัด', '/route'),
      ],
    },
  };
}

function offerCatalogItem(name: string, path: string): JsonLdNode {
  return {
    '@type': 'Offer',
    itemOffered: {
      '@type': 'Service',
      name,
      url: absoluteUrl(path),
      provider: { '@id': ORGANIZATION_ID },
    },
  };
}

export function websiteNode(): JsonLdNode {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_URL,
    name: SITE.name,
    inLanguage: SITE.inLanguage,
    publisher: { '@id': ORGANIZATION_ID },
  };
}

function logoNode(): JsonLdNode {
  return {
    '@type': 'ImageObject',
    '@id': LOGO_ID,
    url: absoluteUrl(SITE.logoImage),
    contentUrl: absoluteUrl(SITE.logoImage),
    caption: `${SITE.name} logo`,
    width: 800,
    height: 600,
  };
}

/** Standard WebPage node pointing back at the site graph. */
export function buildWebPageNode(input: {
  path: string;
  name: string;
  description: string;
  type?: 'WebPage' | 'ContactPage' | 'AboutPage' | 'CollectionPage';
  image?: string;
}): JsonLdNode {
  const url = absoluteUrl(input.path);
  return {
    '@type': input.type ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: input.name,
    description: input.description,
    inLanguage: SITE.inLanguage,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORGANIZATION_ID },
    primaryImageOfPage: input.image
      ? { '@type': 'ImageObject', url: absoluteUrl(input.image) }
      : undefined,
  };
}

export function buildBreadcrumbList(
  items: BreadcrumbItem[],
  idSuffix = '#breadcrumb'
): JsonLdNode {
  const last = items[items.length - 1];
  const base = absoluteUrl(last?.item ?? '/');
  return {
    '@type': 'BreadcrumbList',
    '@id': `${base}${idSuffix}`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.item),
    })),
  };
}

/**
 * Strips inline HTML so structured-data answers are always plain text.
 * Visible FAQ answer copy may contain <strong> for emphasis; JSON-LD must not.
 */
export function plainText(value: string): string {
  return value
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * FAQPage node. Rendered only when the exact same Q&A pairs are visible on the
 * page (required for AEO citation accuracy and to avoid markup/content mismatch).
 */
export function buildFaqPage(faqs: FaqItem[], pagePath: string): JsonLdNode {
  return {
    '@type': 'FAQPage',
    '@id': `${absoluteUrl(pagePath)}#faq`,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: plainText(faq.answer),
      },
    })),
  };
}

/** Service node that always references — never re-declares — the organization. */
export function buildServiceNode(input: {
  path: string;
  name: string;
  serviceType: string;
  description: string;
  areaServedNames?: string[];
  offer?: JsonLdNode;
}): JsonLdNode {
  const url = absoluteUrl(input.path);
  return {
    '@type': 'Service',
    '@id': `${url}#service`,
    name: input.name,
    serviceType: input.serviceType,
    description: input.description,
    url,
    provider: { '@id': ORGANIZATION_ID },
    areaServed:
      input.areaServedNames && input.areaServedNames.length > 0
        ? input.areaServedNames.map((name) => ({
            '@type': 'AdministrativeArea',
            name,
          }))
        : buildAreaServedNodes(),
    ...(input.offer ? { offers: input.offer } : {}),
  };
}

/**
 * Valid numeric Offer. `price` must be a number — schema.org rejects strings such
 * as "Call for price", which previously broke the moto service page Offer.
 */
export function buildPriceOffer(input: {
  path: string;
  price: number;
  priceCurrency?: string;
  name?: string;
}): JsonLdNode {
  const url = absoluteUrl(input.path);
  return {
    '@type': 'Offer',
    '@id': `${url}#offer`,
    url,
    price: input.price,
    priceCurrency: input.priceCurrency ?? SITE.currency,
    availability: 'https://schema.org/InStock',
    priceSpecification: {
      '@type': 'PriceSpecification',
      price: input.price,
      priceCurrency: input.priceCurrency ?? SITE.currency,
      valueAddedTaxIncluded: true,
    },
    ...(input.name ? { name: input.name } : {}),
    seller: { '@id': ORGANIZATION_ID },
  };
}

/** Wraps one or more nodes into a single @graph document. */
export function buildGraph(nodes: (JsonLdNode | null | undefined)[]): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes.filter(Boolean) as JsonLdNode[],
  };
}
