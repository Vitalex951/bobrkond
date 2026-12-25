import { BRAND, CONTACTS, LEGAL, SEO, SITE_URL } from '@/constants/site'

const BUSINESS_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'HVACBusiness',
  name: BRAND.name,
  description: SEO.description,
  url: SITE_URL,
  telephone: CONTACTS.phone,
  email: CONTACTS.email,
  legalName: LEGAL.owner,
  taxID: LEGAL.taxNumber,
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'BY',
    addressLocality: LEGAL.city,
    streetAddress: LEGAL.street,
  },
  areaServed: ['Бобруйск', 'Могилёвская область', 'Минская область'],
  sameAs: [CONTACTS.instagramProfileHref],
}

export const BusinessSchema = () => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BUSINESS_SCHEMA) }} />
)
