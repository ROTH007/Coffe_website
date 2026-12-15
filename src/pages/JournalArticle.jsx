import { useParams } from "react-router-dom";
import SEO from "../components/SEO";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import Breadcrumb from "../components/ui/Breadcrumb";
import Badge from "../components/ui/Badge";
import PlaceholderImage from "../components/ui/PlaceholderImage";
import RelatedArticles from "../components/sections/RelatedArticles";
import ComingSoon from "./ComingSoon";
import { getArticleBySlug, getRelatedArticles } from "../data/journal";
import { getProductBySlug } from "../data/products";
import { useLanguage } from "../i18n/LanguageContext";
import { getArticleSchema, getBreadcrumbSchema } from "../data/structuredData";

export default function JournalArticle() {
  const { t, lang } = useLanguage();
  const { articleSlug } = useParams();
  const article = getArticleBySlug(articleSlug);

  if (!article) return <ComingSoon />;

  const related = getRelatedArticles(article);
  const relatedProduct = article.relatedProductSlug ? getProductBySlug(article.relatedProductSlug) : null;
  const breadcrumbItems = [
    { label: t("journal.breadcrumbParent"), to: "/journal" },
    { label: article.title },
  ];

  return (
    <>
      <SEO
        title={`${article.title} | ${t("journal.hero.title")} — KAMPOT BREW`}
        description={article.excerpt}
        path={`/journal/${article.slug}`}
        structuredData={[getArticleSchema(article), getBreadcrumbSchema(breadcrumbItems)]}
      />
      <Container className="py-10">
        <Breadcrumb items={breadcrumbItems} />
      </Container>

      <Container className="pb-20">
        <article className="mx-auto flex max-w-2xl flex-col gap-6">
          <div className="flex items-center gap-3">
            <Badge>{article.category}</Badge>
            <span className="font-body text-xs uppercase tracking-wide text-coffee">
              {article.publishDate}
            </span>
          </div>

          <h1 className="font-display text-4xl text-espresso">{article.title}</h1>
          <p className="font-body text-sm text-coffee">{t("journal.byAuthor", { author: article.author })}</p>

          <PlaceholderImage
            alt={article.coverImage.alt}
            src={article.coverImage.src}
            webpSrc={article.coverImage.webpSrc}
            avifSrc={article.coverImage.avifSrc}
            ratio="aspect-[16/9]"
            className="my-4"
          />

          <div className="flex flex-col gap-8">
            {article.body.map((section) => (
              <div key={section.heading} className="flex flex-col gap-2">
                <h2 className="font-display text-xl text-espresso">{section.heading}</h2>
                <p className="font-body text-base text-coffee">{section.text}</p>
              </div>
            ))}
          </div>

          {relatedProduct && (
            <p className="border-t border-sand/70 pt-6 font-body text-sm text-coffee">
              {lang === "km" ? "សាកល្បងជាមួយ " : "Try this with "}
              <Button to={`/our-coffee/${relatedProduct.slug}`} variant="ghost" className="!px-0 !py-0">
                {relatedProduct.name}
              </Button>
              {lang === "km" ? " ។" : "."}
            </p>
          )}
        </article>
      </Container>

      <RelatedArticles articles={related} />
    </>
  );
}
