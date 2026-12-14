import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import { Decor, HangingBauble } from "@/christmas";
import FooterSection from "@/components/FooterSection";
import { EASE, RiseText } from "@/components/motion";
import MenuSection from "@/components/MenuSection";
import ReviewsSection from "@/components/ReviewsSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";

import CategoryTiles from "@/components/CategoryTiles";
import breadSliced from "@/assets/bread-sliced.webp";
import b2bSupreme from "@/assets/b2b-supreme-croissants.jpeg";
import charityBread from "@/assets/charity-bread-1.jpg";

const Clients = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24 text-primary">
        {/* Hero */}
        <section className="relative py-20 md:py-28 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${breadSliced})` }}
          />
          <div className="absolute inset-0 bg-background/85 backdrop-blur-[2px]" />
          <Decor name="hollySprig" className="top-4 -left-6 w-24 md:w-36" />
          <Decor name="pinecones" sway={0} delay={0.3} className="hidden sm:block bottom-2 -right-6 w-32 md:w-44" />
          <HangingBauble className="right-[16%]" thread={90} size={44} delay={0.5} />
          <div className="container mx-auto px-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE }}
              className="max-w-3xl mx-auto text-center"
            >
              <RiseText as="h1" onLoad delay={0.2} text="Меню" className="uppercase font-display text-4xl md:text-5xl lg:text-6xl font-light text-foreground mb-6 tracking-wide" />
              <p className="text-muted-foreground text-base md:text-lg font-light leading-relaxed max-w-2xl mx-auto">
                Оберіть улюблену випічку, дізнайтесь години роботи та як нас знайти у Києві.
              </p>
            </motion.div>
          </div>
        </section>

        <MenuSection />
        <ReviewsSection />
        <FAQSection />
        <ContactSection />

        <CategoryTiles
          heading="Інші напрямки пекарні"
          tiles={[
            {
              to: "/b2b",
              title: "HORECA (B2B)",
              image: b2bSupreme,
              alt: "HoReCa (B2B) співпраця для закладів Києва",
            },
            {
              to: "/standard-line",
              title: "СТАНДАРТИЗОВАНА ЛІНІЙКА",
              image: charityBread,
              alt: "Стандартизована лінійка пекарні Перемога",
            },
            {
              to: "/",
              title: "На головну",
              image: breadSliced,
              alt: "Повернутись на головну сторінку",
            },
          ]}
        />
      </main>
      <FooterSection />
    </div>
  );
};

export default Clients;
