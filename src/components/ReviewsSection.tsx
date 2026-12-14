import { motion } from "framer-motion";
import { c } from "@/content";
import { RiseText, Stagger, staggerItem } from "@/components/motion";
import { Decor } from "@/christmas";

const GOOGLE_REVIEWS = "https://maps.app.goo.gl/QyoiGuZsLpDQeFmB9";

const reviews = [1, 2, 3].map((n) => ({
  name: c(`home.reviews.${n}.name`),
  text: c(`home.reviews.${n}.text`),
}));

const ReviewsSection = () => {
  return (
    <section className="relative overflow-x-clip py-24 md:py-32 bg-background border-t border-border">
      <Decor name="hollyGarland" sway={0} className="inset-x-0 mx-auto top-6 md:top-10 w-48 md:w-72" />
      <div className="container mx-auto px-6">
        <RiseText
          text={c("home.reviews.heading")}
          className="text-center mb-16 max-w-3xl mx-auto font-display-black text-foreground text-4xl md:text-6xl lg:text-7xl uppercase leading-[0.9]"
        />

        <Stagger className="grid md:grid-cols-3 gap-10 max-w-5xl mx-auto" gap={0.15}>
          {reviews.map((review) => (
            <motion.figure key={review.name} variants={staggerItem} className="border-t border-foreground pt-6">
              <blockquote className="text-foreground text-sm leading-[1.8] font-light mb-6">
                «{review.text}»
              </blockquote>
              <figcaption className="font-body text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                {review.name}
              </figcaption>
            </motion.figure>
          ))}
        </Stagger>

        <div className="text-center mt-16">
          <a
            href={GOOGLE_REVIEWS}
            target="_blank"
            rel="noopener noreferrer"
            className="link-line inline-block font-body text-[11px] uppercase tracking-[0.3em] text-foreground pb-1"
          >
            Усі відгуки на Google
          </a>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
