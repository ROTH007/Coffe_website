import SEO from "../components/SEO";
import PageHero from "../components/sections/PageHero";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import PlaceholderImage from "../components/ui/PlaceholderImage";
import ContactInfoBlock from "../components/sections/ContactInfoBlock";
import ContactForm from "../components/forms/ContactForm";
import { contact } from "../data/contact";
import { useLanguage } from "../i18n/LanguageContext";
import { pageSeo } from "../data/seo";
import { getLocalBusinessSchema } from "../data/structuredData";
import { images } from "../data/images";

export default function Contact() {
  const { t, lang } = useLanguage();
  const seo = pageSeo.contact[lang];

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        path={pageSeo.contact.path}
        structuredData={[getLocalBusinessSchema()]}
      />
      <PageHero
        eyebrow={t("contact.hero.eyebrow")}
        title={t("contact.hero.title")}
        description={t("contact.hero.description")}
      />

      <section className="py-20 lg:py-28">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-10">
            <SectionHeading eyebrow={t("contact.formEyebrow")} title={t("contact.formTitle")} />
            <ContactForm />
          </div>

          <div className="flex flex-col gap-10">
            <ContactInfoBlock />
            <PlaceholderImage
              src={images.pourOverCloseup.src}
              alt={
                lang === "km"
                  ? "រូបភាពកាហ្វេតុបតែង — ផែនទីទីតាំងពិតប្រាកដនឹងត្រូវបន្ថែមនៅពេលមានអាសយដ្ឋានពិតប្រាកដ"
                  : "Decorative coffee photo — a real interactive map will be added once the café's real address is confirmed"
              }
              ratio="aspect-[4/3]"
            />
          </div>
        </Container>
      </section>

      <section className="bg-beige py-16">
        <Container className="flex flex-col items-start gap-3">
          <SectionHeading eyebrow={t("contact.businessEyebrow")} title={t("contact.businessTitle")} />
          <p className="max-w-xl font-body text-sm text-coffee">
            {t("contact.businessText")}
            <span className="font-semibold text-espresso">{contact.businessInquiryEmail}</span>.
          </p>
        </Container>
      </section>
    </>
  );
}
