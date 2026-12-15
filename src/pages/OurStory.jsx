import SEO from "../components/SEO";
import PageHero from "../components/sections/PageHero";
import StoryBlock from "../components/sections/StoryBlock";
import ValuesGrid from "../components/sections/ValuesGrid";
import { story } from "../data/story";
import { useLanguage } from "../i18n/LanguageContext";
import { pageSeo } from "../data/seo";
import { images } from "../data/images";

export default function OurStory() {
  const { t, lang } = useLanguage();
  const seo = pageSeo.ourStory[lang];

  return (
    <>
      <SEO title={seo.title} description={seo.description} path={pageSeo.ourStory.path} />
      <PageHero
        eyebrow={t("ourStory.hero.eyebrow")}
        title={t("ourStory.hero.title")}
        description={story.intro}
        image={{ src: images.cafeWindowSeating.src, alt: images.cafeWindowSeating.alt[lang] }}
      />
      <StoryBlock
        eyebrow={t("ourStory.philosophy.eyebrow")}
        title={t("ourStory.philosophy.title")}
        text={story.philosophy}
        imageSrc={images.coffeeScoopBeans.src}
        imageAlt={images.coffeeScoopBeans.alt[lang]}
      />
      <StoryBlock
        eyebrow={t("ourStory.identity.eyebrow")}
        title={t("ourStory.identity.title")}
        text={story.cambodianIdentity}
        imageSrc={images.coffeeCherryHarvestHand.src}
        imageAlt={images.coffeeCherryHarvestHand.alt[lang]}
        reverse
      />
      <StoryBlock
        eyebrow={t("ourStory.craftsmanship.eyebrow")}
        title={t("ourStory.craftsmanship.title")}
        text={story.craftsmanship}
        imageSrc={images.coffeeRoasterMachine.src}
        imageAlt={images.coffeeRoasterMachine.alt[lang]}
      />
      <ValuesGrid />
    </>
  );
}
