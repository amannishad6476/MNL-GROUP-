// Valid JSON-LD Structured Data Builders for MNL GROUP
// Strictly uses verified business data. Never invents addresses, coordinates, ratings, or review counts.

export const SITE_BASE_URL = "https://mnl-group-customer-website.vercel.app";

export function buildOrganizationSchema(company, socialLinks = []) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_BASE_URL}/#organization`,
    "name": company?.name || "MNL GROUP",
    "url": SITE_BASE_URL,
    "description": company?.shortDescription,
    "email": company?.email || "amannishad6476@gmail.com",
    "telephone": "+917668415684",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+917668415684",
      "email": company?.email || "amannishad6476@gmail.com",
      "contactType": "customer service",
      "areaServed": "IN",
      "availableLanguage": ["en", "hi"]
    },
    "sameAs": socialLinks.filter(s => s.active && s.url).map(s => s.url)
  };
}

export function buildWebSiteSchema(company) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_BASE_URL}/#website`,
    "url": SITE_BASE_URL,
    "name": company?.name || "MNL GROUP",
    "description": company?.tagline || "Building Dreams. Creating Futures.",
    "publisher": {
      "@id": `${SITE_BASE_URL}/#organization`
    }
  };
}

export function buildLocalBusinessSchema(company, areaServedCities = ["Lucknow", "Uttar Pradesh"]) {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${SITE_BASE_URL}/#localbusiness`,
    "name": company?.name || "MNL GROUP",
    "url": SITE_BASE_URL,
    "telephone": "+917668415684",
    "email": company?.email || "amannishad6476@gmail.com",
    "description": company?.shortDescription,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Lucknow",
      "addressRegion": "Uttar Pradesh",
      "addressCountry": "IN"
    },
    "areaServed": areaServedCities.map(city => ({
      "@type": city.toLowerCase().includes("pradesh") ? "State" : "City",
      "name": city
    })),
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "09:00",
        "closes": "19:00"
      }
    ]
  };
}

export function buildServiceSchema(service, company, url) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.title,
    "serviceType": service.categoryName,
    "description": service.shortDesc || service.fullDesc,
    "url": url,
    "provider": {
      "@type": "HomeAndConstructionBusiness",
      "name": company?.name || "MNL GROUP",
      "url": SITE_BASE_URL,
      "telephone": "+917668415684",
      "email": company?.email || "amannishad6476@gmail.com"
    },
    "areaServed": [
      { "@type": "City", "name": "Lucknow" },
      { "@type": "State", "name": "Uttar Pradesh" }
    ]
  };
}

export function buildBreadcrumbSchema(items = []) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": item.name,
      "item": item.url.startsWith("http") ? item.url : `${SITE_BASE_URL}${item.url}`
    }))
  };
}

export function buildFaqSchema(faqs = []) {
  if (!faqs || faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
}
