import { Helmet } from "react-helmet-async";
import { useLanguage } from "../i18n/LanguageContext";
import { siteUrl, siteName, defaultOgImage } from "../data/seo";

export default function SEO({
  title,
  description,
  path = "/",
  image = defaultOgImage,
  structuredData = [],
  noindex = false,
}) {
  const { lang } = useLanguage();
  const canonical = `${siteUrl}${path}`;
  const ogLocale = lang === "km" ? "km_KH" : "en_US";
  const schemas = Array.isArray(structuredData) ? structuredData : [structuredData];

  return (
    <Helmet htmlAttributes={{ lang }}>
      <title>{title}</title>
      <meta name="description" content={description} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}
      <link rel="canonical" href={canonical} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={`${siteUrl}${image}`} />
      <meta property="og:locale" content={ogLocale} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${siteUrl}${image}`} />

      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}
