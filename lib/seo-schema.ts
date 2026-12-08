import { SITE_LOCATION } from "@/lib/site"

type FaqItem = { question: string; answer: string }

export function sportsActivityLocationJsonLd(
  name: string,
  description: string,
  path: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "SportsActivityLocation",
    name,
    description,
    url: `${SITE_LOCATION.url}${path}`,
    telephone: SITE_LOCATION.phone,
    email: SITE_LOCATION.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_LOCATION.streetAddress,
      addressLocality: SITE_LOCATION.addressLocality,
      addressRegion: SITE_LOCATION.addressRegion,
      postalCode: SITE_LOCATION.postalCode,
      addressCountry: SITE_LOCATION.addressCountry,
    },
    openingHours: SITE_LOCATION.openingHours,
    geo: {
      "@type": "GeoCoordinates",
      latitude: 18.5595,
      longitude: 73.7868,
    },
    parentOrganization: {
      "@type": "Organization",
      name: SITE_LOCATION.name,
      url: SITE_LOCATION.url,
    },
  }
}

export function faqPageJsonLd(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  }
}