import { images } from "./images";

export const productCategories = ["All", "Whole Bean", "Ground"];

// Generic brewing/bean photos reused across all products as gallery slots 1-3,
// since no real KAMPOT BREW product/packaging photography exists yet.
// See image-credits.json for source/license per photo.
const galleryPhoto2 = {
  alt: "Pour-over coffee dripping into a V60-style filter placed on a digital kitchen scale",
  src: images.pourOverV60Scale.src,
};
const galleryPhoto3 = {
  alt: "Close-up of coffee grounds in a paper filter during pour-over brewing, with a copper-toned stand",
  src: images.pourOverArtisticSetup.src,
};

export const products = [
  {
    id: "p1",
    slug: "signature-blend",
    name: "Signature Blend",
    category: "Whole Bean",
    shortDescription: "Our house blend, the one we brew every day in the café.",
    longDescription:
      "[FULL PRODUCT DESCRIPTION — TO BE PROVIDED BY BUSINESS. This space will describe what makes the Signature Blend distinct once the business confirms the real details.]",
    roastLevel: "[TO BE PROVIDED]",
    flavorNotes: ["[TO BE PROVIDED]"],
    weightOptions: ["[TO BE PROVIDED]"],
    price: "[PRICE TO BE PROVIDED]",
    featured: true,
    image: {
      alt: "Macro close-up of whole roasted coffee beans (generic photo — not the real Signature Blend packaging)",
      src: images.coffeeBeansMacro.src,
    },
    gallery: [
      {
        alt: "Macro close-up of whole roasted coffee beans (generic photo — not the real Signature Blend packaging)",
        src: images.coffeeBeansMacro.src,
      },
      galleryPhoto2,
      galleryPhoto3,
    ],
    brewingRecommendations: [
      { method: "Pour Over", ratio: "[TO BE PROVIDED]", notes: "[TO BE PROVIDED]" },
      { method: "French Press", ratio: "[TO BE PROVIDED]", notes: "[TO BE PROVIDED]" },
    ],
    relatedProductIds: ["p2", "p3"],
  },
  {
    id: "p2",
    slug: "dark-roast",
    name: "Dark Roast",
    category: "Whole Bean",
    shortDescription: "A bolder cup for those who like their coffee strong.",
    longDescription:
      "[FULL PRODUCT DESCRIPTION — TO BE PROVIDED BY BUSINESS.]",
    roastLevel: "[TO BE PROVIDED]",
    flavorNotes: ["[TO BE PROVIDED]"],
    weightOptions: ["[TO BE PROVIDED]"],
    price: "[PRICE TO BE PROVIDED]",
    featured: true,
    image: {
      alt: "Black-and-white close-up of dark roasted coffee beans (generic photo — not the real Dark Roast packaging)",
      src: images.coffeeBeansBw.src,
    },
    gallery: [
      {
        alt: "Black-and-white close-up of dark roasted coffee beans (generic photo — not the real Dark Roast packaging)",
        src: images.coffeeBeansBw.src,
      },
      galleryPhoto2,
      galleryPhoto3,
    ],
    brewingRecommendations: [
      { method: "Espresso", ratio: "[TO BE PROVIDED]", notes: "[TO BE PROVIDED]" },
      { method: "Moka Pot", ratio: "[TO BE PROVIDED]", notes: "[TO BE PROVIDED]" },
    ],
    relatedProductIds: ["p1", "p3"],
  },
  {
    id: "p3",
    slug: "ground-filter",
    name: "Ground Filter Roast",
    category: "Ground",
    shortDescription: "Ground for filter brewing at home.",
    longDescription:
      "[FULL PRODUCT DESCRIPTION — TO BE PROVIDED BY BUSINESS.]",
    roastLevel: "[TO BE PROVIDED]",
    flavorNotes: ["[TO BE PROVIDED]"],
    weightOptions: ["[TO BE PROVIDED]"],
    price: "[PRICE TO BE PROVIDED]",
    featured: true,
    image: {
      alt: "Metal scoop filled with roasted coffee beans (generic photo — not the real Ground Filter Roast packaging)",
      src: images.coffeeScoopBeans.src,
    },
    gallery: [
      {
        alt: "Metal scoop filled with roasted coffee beans (generic photo — not the real Ground Filter Roast packaging)",
        src: images.coffeeScoopBeans.src,
      },
      galleryPhoto2,
      galleryPhoto3,
    ],
    brewingRecommendations: [
      { method: "Drip Filter", ratio: "[TO BE PROVIDED]", notes: "[TO BE PROVIDED]" },
      { method: "Pour Over", ratio: "[TO BE PROVIDED]", notes: "[TO BE PROVIDED]" },
    ],
    relatedProductIds: ["p1", "p2"],
  },
];

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(product) {
  if (!product) return [];
  return product.relatedProductIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);
}
