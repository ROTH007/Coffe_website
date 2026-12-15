import { images } from "./images";

export const journalCategories = ["All", "Brewing Guides", "Café Life", "Coffee Basics"];

export const journal = [
  {
    id: "j1",
    slug: "brewing-at-home",
    title: "Brewing a Better Cup at Home",
    category: "Brewing Guides",
    excerpt: "A few simple habits that make a real difference in your morning cup.",
    publishDate: "[DATE TO BE PROVIDED]",
    author: "[AUTHOR TO BE PROVIDED]",
    coverImage: {
      alt: "Close-up of pour-over coffee brewing, with steam rising from a copper kettle and glass carafes",
      src: images.pourOverCloseup.src,
    },
    body: [
      {
        heading: "Start With Fresh Water",
        text: "Water makes up most of your cup, so its quality matters. Filtered water free of strong odors or chlorine taste will let the coffee's own flavor come through, rather than competing with it.",
      },
      {
        heading: "Measure, Don't Guess",
        text: "A common starting ratio is about 1 gram of coffee for every 15-17 grams of water, adjusted to taste. Using a kitchen scale instead of eyeballing scoops makes your results far more consistent from one brew to the next.",
      },
      {
        heading: "Grind Size Matters",
        text: "Different brewing methods need different grind sizes. Too fine for your method and the coffee can taste bitter and over-extracted; too coarse and it can taste weak and sour. If a recipe isn't working, grind size is often the first thing worth adjusting.",
      },
    ],
    relatedArticleIds: ["j3", "j2"],
    relatedProductSlug: "signature-blend",
  },
  {
    id: "j2",
    slug: "inside-the-cafe",
    title: "Inside the Café",
    category: "Café Life",
    excerpt: "A look at how we run things day to day.",
    publishDate: "[DATE TO BE PROVIDED]",
    author: "[AUTHOR TO BE PROVIDED]",
    coverImage: {
      alt: "Hand holding a cup under an espresso machine's portafilter spout (generic photo, not KAMPOT BREW's own café)",
      src: images.espressoMachinePour.src,
    },
    body: [
      { heading: "A Typical Morning", text: "[CONTENT TO BE PROVIDED BY BUSINESS]" },
      { heading: "Who Makes Your Coffee", text: "[CONTENT TO BE PROVIDED BY BUSINESS]" },
    ],
    relatedArticleIds: ["j1", "j3"],
  },
  {
    id: "j3",
    slug: "choosing-a-roast",
    title: "Choosing a Roast",
    category: "Coffee Basics",
    excerpt: "What roast level actually changes in your cup.",
    publishDate: "[DATE TO BE PROVIDED]",
    author: "[AUTHOR TO BE PROVIDED]",
    coverImage: {
      alt: "Black-and-white close-up of dark roasted coffee beans",
      src: images.coffeeBeansBw.src,
    },
    body: [
      {
        heading: "Light vs. Dark",
        text: "Lighter roasts spend less time roasting, so they tend to keep more of the bean's original, often brighter and more acidic flavors. Darker roasts spend longer over heat, developing bolder, heavier, sometimes smoky or bittersweet notes as the sugars caramelize further.",
      },
      {
        heading: "Matching Roast to Brew Method",
        text: "Lighter roasts are often favored for pour-over and filter methods that highlight subtle flavor differences. Darker roasts are commonly chosen for espresso and milk-based drinks, where a bolder flavor holds up against milk. Neither is objectively better — it comes down to personal taste.",
      },
    ],
    relatedArticleIds: ["j1", "j2"],
    relatedProductSlug: "dark-roast",
  },
];

export function getArticleBySlug(slug) {
  return journal.find((a) => a.slug === slug);
}

export function getRelatedArticles(article) {
  if (!article) return [];
  return article.relatedArticleIds
    .map((id) => journal.find((a) => a.id === id))
    .filter(Boolean);
}
