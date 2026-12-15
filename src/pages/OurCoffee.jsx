import { useState, useMemo } from "react";
import SEO from "../components/SEO";
import PageHero from "../components/sections/PageHero";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import ProductFilters from "../components/sections/ProductFilters";
import ProductCard from "../components/sections/ProductCard";
import FAQ from "../components/sections/FAQ";
import { products } from "../data/products";
import { useLanguage } from "../i18n/LanguageContext";
import { pageSeo } from "../data/seo";
import { getFaqSchema } from "../data/structuredData";
import { faq } from "../data/faq";

export default function OurCoffee() {
  const { t, lang } = useLanguage();
  const seo = pageSeo.ourCoffee[lang];
  const [selected, setSelected] = useState("All");

  const filtered = useMemo(
    () => (selected === "All" ? products : products.filter((p) => p.category === selected)),
    [selected]
  );

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        path={pageSeo.ourCoffee.path}
        structuredData={[getFaqSchema(faq.map((f) => ({ question: f.question.en, answer: f.answer.en })))]}
      />
      <PageHero
        eyebrow={t("ourCoffee.hero.eyebrow")}
        title={t("ourCoffee.hero.title")}
        description={t("ourCoffee.hero.description")}
        imageAlt={t("ourCoffee.hero.imageAlt")}
      />
      <section className="py-20 lg:py-28">
        <Container>
          <ProductFilters selected={selected} onSelect={setSelected} />

          <p className="mt-4 font-body text-xs text-coffee" aria-live="polite">
            {t("ourCoffee.filterNote", { count: filtered.length, total: products.length })}
          </p>

          {filtered.length === 0 ? (
            <p className="mt-10 font-body text-sm text-coffee">{t("ourCoffee.noResults")}</p>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          <div className="mt-10 border-t border-sand/70 pt-8">
            <p className="font-body text-sm text-coffee">
              {lang === "km" ? "មិនប្រាកដថាគួរផ្សំយ៉ាងដូចម្តេចទេ? " : "Not sure how to brew it? "}
              <Button to="/journal/brewing-at-home" variant="ghost" className="!px-0 !py-0">
                {lang === "km" ? "អានមគ្គុទ្ទេសក៍ផ្សំកាហ្វេរបស់យើង" : "Read our brewing guide"}
              </Button>
            </p>
          </div>
        </Container>
      </section>
      <FAQ />
    </>
  );
}
