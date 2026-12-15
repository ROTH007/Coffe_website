import { siteUrl, siteName, businessDescription } from "./seo";
import { cafe } from "./cafe";
import { contact } from "./contact";

// All address/geo/hours/price fields are placeholders until the business
// confirms them — do not replace these with invented values.
export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: siteName,
    description: businessDescription.en,
    url: siteUrl,
    telephone: contact.phone,
    email: contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: cafe.address,
      addressCountry: "KH",
    },
    openingHours: cafe.openingHours,
    servesCuisine: "Coffee",
    sameAs: [contact.socialLinks.instagram.url, contact.socialLinks.facebook.url],
  };
}

export function getProductSchema(product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.longDescription,
    category: product.category,
    brand: { "@type": "Brand", name: siteName },
    image: `${siteUrl}${product.image.src}`,
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: product.price,
      availability: "https://schema.org/InStock",
      url: `${siteUrl}/our-coffee/${product.slug}`,
    },
  };
}

export function getFaqSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function getBreadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      item: item.to ? `${siteUrl}${item.to}` : undefined,
    })),
  };
}

export function getArticleSchema(article) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishDate,
    author: { "@type": "Person", name: article.author },
    publisher: { "@type": "Organization", name: siteName },
    mainEntityOfPage: `${siteUrl}/journal/${article.slug}`,
  };
}
