import { useParams } from "react-router-dom";
import SEO from "../components/SEO";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import Breadcrumb from "../components/ui/Breadcrumb";
import ProductGallery from "../components/sections/ProductGallery";
import BrewGuide from "../components/sections/BrewGuide";
import RelatedProducts from "../components/sections/RelatedProducts";
import ComingSoon from "./ComingSoon";
import { getProductBySlug, getRelatedProducts } from "../data/products";
import { useLanguage } from "../i18n/LanguageContext";
import { getProductSchema, getBreadcrumbSchema } from "../data/structuredData";
import { pageSeo } from "../data/seo";

export default function ProductDetails() {
  const { t, lang } = useLanguage();
  const { productSlug } = useParams();
  const product = getProductBySlug(productSlug);

  if (!product) return <ComingSoon />;

  const related = getRelatedProducts(product);
  const breadcrumbItems = [
    { label: t("productDetails.breadcrumbParent"), to: "/our-coffee" },
    { label: product.name },
  ];
  const seoTitle =
    lang === "km"
      ? `${product.name} | ${pageSeo.ourCoffee.km.title}`
      : `${product.name} | ${pageSeo.ourCoffee.en.title}`;

  return (
    <>
      <SEO
        title={seoTitle}
        description={product.shortDescription}
        path={`/our-coffee/${product.slug}`}
        structuredData={[getProductSchema(product), getBreadcrumbSchema(breadcrumbItems)]}
      />
      <Container className="py-10">
        <Breadcrumb items={breadcrumbItems} />
      </Container>

      <Container className="grid grid-cols-1 gap-12 pb-20 lg:grid-cols-2 lg:pb-28">
        <ProductGallery gallery={product.gallery} />

        <div className="flex flex-col gap-6">
          <div>
            <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-coffee">
              {product.category}
            </span>
            <h1 className="mt-2 font-display text-4xl text-espresso">{product.name}</h1>
          </div>

          <p className="font-body text-base text-coffee">{product.longDescription}</p>

          <dl className="grid grid-cols-2 gap-4 border-y border-sand/70 py-5">
            <div>
              <dt className="font-body text-xs uppercase tracking-wide text-coffee">
                {t("productDetails.roastLevel")}
              </dt>
              <dd className="font-body text-sm text-espresso">{product.roastLevel}</dd>
            </div>
            <div>
              <dt className="font-body text-xs uppercase tracking-wide text-coffee">
                {t("productDetails.flavorNotes")}
              </dt>
              <dd className="font-body text-sm text-espresso">{product.flavorNotes.join(", ")}</dd>
            </div>
            <div>
              <dt className="font-body text-xs uppercase tracking-wide text-coffee">
                {t("productDetails.weight")}
              </dt>
              <dd className="font-body text-sm text-espresso">{product.weightOptions.join(", ")}</dd>
            </div>
            <div>
              <dt className="font-body text-xs uppercase tracking-wide text-coffee">
                {t("productDetails.price")}
              </dt>
              <dd className="font-body text-sm text-espresso">{product.price}</dd>
            </div>
          </dl>

          <BrewGuide recommendations={product.brewingRecommendations} />

          <p className="font-body text-sm text-coffee">
            {lang === "km" ? "ចង់ដឹងបន្ថែម? " : "Want more detail? "}
            <Button to="/journal/brewing-at-home" variant="ghost" className="!px-0 !py-0">
              {lang === "km" ? "អានមគ្គុទ្ទេសក៍ផ្សំកាហ្វេពេញលេញ" : "Read our full brewing guide"}
            </Button>
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Button to="/contact">{t("productDetails.askCta")}</Button>
            <Button to="/our-coffee" variant="secondary">
              {t("productDetails.backCta")}
            </Button>
          </div>
        </div>
      </Container>

      <RelatedProducts products={related} />
    </>
  );
}
