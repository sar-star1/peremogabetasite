import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { c } from "@/content";
import { EASE, RiseText } from "@/components/motion";
import { Decor, HangingBauble } from "@/christmas";

// Editorial hero: full-bleed photo, huge wordmark, floating link bar below.
// The wordmark rises letter by letter while the photo settles from a slight
// zoom, as if just out of the oven; on scroll the photo drifts slower than the
// page and the wordmark lifts away.
const HeroSection = () => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 140]);
  const wordY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -80]);
  const wordOpacity = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0]);

  return (
    <header
      ref={ref}
      className="relative bg-background min-h-[100svh] md:min-h-screen flex items-center justify-center pt-24 pb-28 md:pt-28 md:pb-32 overflow-hidden"
      role="banner"
    >
      {/* Background photo — editable from the dashboard (home.hero.image). */}
      <motion.img
        src={c("home.hero.image")}
        alt="Свіжа випічка та десерти пекарні Перемога на світлому столі"
        className="absolute inset-0 h-full w-full object-cover select-none"
        style={{ y: photoY }}
        initial={{ scale: 1.12 }}
        animate={{ scale: 1.02 }}
        transition={{ duration: 2.6, ease: EASE }}
        draggable={false}
        loading="eager"
        width={1920}
        height={1088}
      />
      {/* Soft cream scrim so the wordmark stays readable over the photo. */}
      <div className="absolute inset-0 bg-hero-scrim" aria-hidden="true" />
      {/* Bottom fade into the next section. */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-hero-overlay" aria-hidden="true" />

      {/* Christmas edition */}
      <Decor name="pineBranch" turn={-120} className="top-16 -left-10 w-32 md:top-14 md:-left-6 md:w-56" />
      <Decor name="larchBranch" flip turn={-12} delay={0.3} className="hidden sm:block top-24 -right-16 w-72 md:w-96" />
      <HangingBauble className="left-[22%] md:left-[9%]" thread={170} size={44} delay={0.4} />
      <HangingBauble className="right-[7%] md:right-[5%]" thread={240} size={58} delay={0.7} />
      <HangingBauble className="hidden md:flex right-[13%]" thread={130} size={38} delay={1} />

      <div className="container relative mx-auto w-full px-6">
        <motion.div
          style={{ y: wordY, opacity: wordOpacity }}
          className="relative z-10 flex flex-col items-center justify-center text-center pointer-events-none"
        >
          <h1 className="font-display-black text-foreground leading-[0.85] text-[18vw] sm:text-[14vw] md:text-[11vw] lg:text-[10rem] xl:text-[12rem]">
            <RiseText as="span" by="char" text={c("home.hero.title1")} onLoad delay={0.25} className="block" />{" "}
            <RiseText as="span" by="char" text={c("home.hero.title2")} onLoad delay={0.6} className="block" />
          </h1>
        </motion.div>

        {/* Floating link bar at the bottom of the viewport */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.3, ease: EASE }}
          className="fixed bottom-5 md:bottom-6 left-0 right-0 z-40 flex items-center justify-center pointer-events-none"
          data-m-bar
        >
          <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-3 md:gap-4 bg-background/80 backdrop-blur-md border border-border rounded-full px-4 py-3 md:px-6 md:py-3.5 shadow-lg">
            {[
              { to: c("home.hero.cta1.to"), label: c("home.hero.cta1") },
              { to: c("home.hero.cta2.to"), label: c("home.hero.cta2") },
              { to: c("home.hero.cta3.to"), label: c("home.hero.cta3") },
            ].map((cta, i) => (
              <Link
                key={i}
                to={cta.to}
                className="m-btn font-body text-[10px] md:text-[11px] uppercase tracking-[0.25em] text-white bg-foreground rounded-full px-5 py-2.5 md:px-6 md:py-3 hover:bg-foreground/85 active:scale-[0.97] transition-[background-color,transform] duration-200"
              >
                {cta.label}
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </header>
  );
};

export default HeroSection;
