import { motion } from "framer-motion";
import Container from "../ui/Container";
import PlaceholderImage from "../ui/PlaceholderImage";

export default function PageHero({ eyebrow, title, description, imageAlt, image }) {
  return (
    <section className="bg-beige">
      <Container className="grid grid-cols-1 items-center gap-10 py-16 lg:grid-cols-2 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col gap-4"
        >
          {eyebrow && (
            <span className="font-body text-xs font-semibold uppercase tracking-[0.25em] text-coffee">
              {eyebrow}
            </span>
          )}
          <h1 className="font-display text-4xl leading-tight text-espresso sm:text-5xl">{title}</h1>
          {description && <p className="max-w-md font-body text-base text-coffee">{description}</p>}
        </motion.div>

        {(imageAlt || image) && (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          >
            {image ? (
              <PlaceholderImage
                src={image.src}
                webpSrc={image.webpSrc}
                avifSrc={image.avifSrc}
                alt={image.alt}
                ratio="aspect-[4/3]"
              />
            ) : (
              <PlaceholderImage alt={imageAlt} ratio="aspect-[4/3]" />
            )}
          </motion.div>
        )}
      </Container>
    </section>
  );
}
