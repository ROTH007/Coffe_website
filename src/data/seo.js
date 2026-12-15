// Replace with the real production domain before launch — every canonical/OG URL
// and the sitemap/robots.txt below are built from this one placeholder.
export const siteUrl = "https://[SITE DOMAIN]";
export const siteName = "KAMPOT BREW";
export const defaultOgImage = "/og-image-placeholder.svg";

// One canonical description of the business, reused everywhere a short description
// is needed (meta descriptions, LocalBusiness schema, etc.) so the brand reads
// consistently across the whole site and to search engines.
export const businessDescription = {
  en: "KAMPOT BREW is a café and packaged coffee brand in Cambodia, serving coffee to drink in and bags of the same coffee to take home. [FURTHER BUSINESS DETAILS TO BE PROVIDED]",
  km: "KAMPOT BREW គឺជាម៉ាកហាងកាហ្វេ និងកាហ្វេវេចខ្ចប់នៅកម្ពុជា ដែលបម្រើកាហ្វេសម្រាប់ផឹកនៅហាង ព្រមទាំងកាហ្វេដូចគ្នាសម្រាប់យកទៅផ្ទះ។ [ព័ត៌មានលម្អិតបន្ថែម ត្រូវផ្តល់ដោយអាជីវកម្ម]",
};

export const pageSeo = {
  home: {
    path: "/",
    en: {
      title: "KAMPOT BREW — A Taste of Cambodia | Café & Coffee",
      description: businessDescription.en,
    },
    km: {
      title: "KAMPOT BREW — រសជាតិកម្ពុជា | ហាងកាហ្វេ និងកាហ្វេវេចខ្ចប់",
      description: businessDescription.km,
    },
  },
  ourCafe: {
    path: "/our-cafe",
    en: {
      title: "Our Café | KAMPOT BREW",
      description: "Visit the KAMPOT BREW café: our beverage menu, gallery, opening hours, and location.",
    },
    km: {
      title: "ហាងកាហ្វេរបស់យើង | KAMPOT BREW",
      description: "ទស្សនាហាងកាហ្វេ KAMPOT BREW៖ ម៉ឺនុយភេសជ្ជៈ វិចិត្រសាល ម៉ោងបើក និងទីតាំង។",
    },
  },
  ourCoffee: {
    path: "/our-coffee",
    en: {
      title: "Our Coffee | Shop Packaged Coffee — KAMPOT BREW",
      description: "Browse KAMPOT BREW's packaged coffee — whole bean and ground — the same coffee served in our café.",
    },
    km: {
      title: "កាហ្វេរបស់យើង | ទិញកាហ្វេវេចខ្ចប់ — KAMPOT BREW",
      description: "ទស្សនាកាហ្វេវេចខ្ចប់របស់ KAMPOT BREW — គ្រាប់ទាំងមូល និងកិនម៉ត់ — ដូចគ្នានឹងកាហ្វេនៅហាងយើង។",
    },
  },
  ourStory: {
    path: "/our-story",
    en: {
      title: "Our Story | KAMPOT BREW",
      description: "The philosophy, Cambodian identity, and craftsmanship behind KAMPOT BREW.",
    },
    km: {
      title: "រឿងរ៉ាវរបស់យើង | KAMPOT BREW",
      description: "ទស្សនវិជ្ជា អត្តសញ្ញាណខ្មែរ និងសិប្បកម្មដែលនៅពីក្រោយ KAMPOT BREW។",
    },
  },
  journal: {
    path: "/journal",
    en: {
      title: "Coffee Journal | Brewing Guides & Café Notes — KAMPOT BREW",
      description: "Brewing guides, café life, and coffee basics from KAMPOT BREW.",
    },
    km: {
      title: "ទិនានុប្បវត្តិកាហ្វេ | មគ្គុទ្ទេសក៍ និងកំណត់ចំណាំ — KAMPOT BREW",
      description: "មគ្គុទ្ទេសក៍ផ្សំកាហ្វេ ជីវិតហាងកាហ្វេ និងមូលដ្ឋានគ្រឹះកាហ្វេ ពី KAMPOT BREW។",
    },
  },
  contact: {
    path: "/contact",
    en: {
      title: "Contact Us | KAMPOT BREW",
      description: "Get in touch with KAMPOT BREW for questions, café visits, or wholesale and business inquiries.",
    },
    km: {
      title: "ទាក់ទងមកយើង | KAMPOT BREW",
      description: "ទាក់ទងមក KAMPOT BREW សម្រាប់សំណួរ ការមកលេងហាង ឬការសាកសួរអាជីវកម្ម និងលក់ដុំ។",
    },
  },
};
