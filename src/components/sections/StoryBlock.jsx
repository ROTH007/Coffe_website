import { motion } from "framer-motion";
import Container from "../ui/Container";
import PlaceholderImage from "../ui/PlaceholderImage";

export default function StoryBlock({ eyebrow, title, text, imageAlt, imageSrc, reverse = false }) {
  return (
    <section className="py-16 lg:py-20">
      <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className={`flex flex-col gap-4 ${reverse ? "lg:order-2" : ""}`}
        >
          <span className="font-body text-xs font-semibold uppercase tracking-[0.25em] text-coffee">
            {eyebrow}
          </span>
          <h2 className="font-display text-3xl text-espresso sm:text-4xl">{title}</h2>
          <p className="max-w-md font-body text-base text-coffee">{text}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className={reverse ? "lg:order-1" : ""}
        >
          <PlaceholderImage src={imageSrc} alt={imageAlt} ratio="aspect-[4/3]" />
        </motion.div>
      </Container>
    </section>
  );
}
