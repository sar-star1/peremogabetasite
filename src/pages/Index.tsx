import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CategoryTiles from "@/components/CategoryTiles";
import PromoStrip from "@/components/PromoStrip";
import ReviewsSection from "@/components/ReviewsSection";
import PhotoMarquee from "@/components/PhotoMarquee";

import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import FooterSection from "@/components/FooterSection";
import { c, Paragraphs } from "@/content";
import { Decor } from "@/christmas";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar revealOnScroll />
      <main data-m-main>
        <div data-m="hero">
          <HeroSection />
        </div>
        <div data-m="marquee">
          <PhotoMarquee direction="right" speed={70} />
        </div>

        <div data-m="tiles">
          <CategoryTiles heading={c("home.tiles.heading")} />
        </div>

        <div data-m="promo1">
          <PromoStrip
            imageAlt="Команда пекарні Перемога — серце ремісничої випічки в Києві"
            accent={0}
            decor={<Decor name="hollySprig" className="-top-10 -right-6 w-28 md:w-36" />}
            title={c("home.promo1.title")}
            image={c("home.promo1.image")}
            description={<Paragraphs k="home.promo1.text" />}
            ctaLabel={c("home.promo1.cta")}
            ctaHref="/clients"
          />
        </div>

        <div data-m="promo2">
          <PromoStrip
            reverse
            accent={1}
            decor={<Decor name="pinecones" sway={0} className="-bottom-10 -left-8 w-32 md:w-40" />}
            title={c("home.promo2.title")}
            image={c("home.promo2.image")}
            imageAlt="Авторські торти, еклери та десерти пекарні Перемога"
            description={<Paragraphs k="home.promo2.text" />}
            ctaLabel={c("home.promo2.cta")}
            ctaHref="/clients"
          />
        </div>

        <div data-m="promo3">
          <PromoStrip
            imageAlt="Поставки авторської випічки для кав'ярень та ресторанів Києва, Ірпеня, Бучі"
            accent={2}
            decor={<Decor name="pineBranch" turn={60} className="-top-12 -left-10 w-24 md:w-32" />}
            title={c("home.promo3.title")}
            image={c("home.promo3.image")}
            description={<Paragraphs k="home.promo3.text" />}
            ctaLabel={c("home.promo3.cta")}
            ctaHref="/b2b"
          />
        </div>

        <div data-m="promo4">
          <PromoStrip
            reverse
            accent={3}
            decor={<Decor name="treeEngraved" sway={0} className="-bottom-6 -right-8 w-24 md:w-32" />}
            title={c("home.promo4.title")}
            image={c("home.promo4.image")}
            imageAlt="Стандартизована лінійка випічки пекарні Перемога"
            description={<Paragraphs k="home.promo4.text" />}
            ctaLabel={c("home.promo4.cta")}
            ctaHref="/standard-line"
          />
        </div>

        <div data-m="reviews">
          <ReviewsSection />
        </div>
        <div data-m="faq">
          <FAQSection />
        </div>
        <div data-m="contact">
          <ContactSection />
        </div>
      </main>
      <FooterSection />
    </div>
  );
};

export default Index;
