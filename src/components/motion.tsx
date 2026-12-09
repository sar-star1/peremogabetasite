import { useRef, type ElementType, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type Variants,
} from "framer-motion";

/**
 * Shared motion vocabulary for the site.
 *
 * One slow, soft ease for everything ("dough rising", not "app bouncing"):
 * things rise into place, photos open like a slice being cut, the pastel
 * paper behind a photo slides out from under it. Every effect settles into a
 * normal, readable page, and visitors who ask their system for reduced motion
 * get the final state straight away (see <MotionConfig reducedMotion="user">
 * in AppShell, plus the explicit checks below for clip-path and parallax).
 */

export const EASE = [0.22, 1, 0.36, 1] as const;

const inView = { once: true, margin: "0px 0px -12% 0px" } as const;

/** Fades and lifts its children into place when scrolled into view. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inView}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

const lineParent: Variants = {
  hidden: {},
  shown: ({ stagger, delay }: { stagger: number; delay: number }) => ({
    transition: { staggerChildren: stagger, delayChildren: delay },
  }),
};

const lineChild: Variants = {
  hidden: { y: "110%" },
  shown: { y: "0%", transition: { duration: 0.95, ease: EASE } },
};

/**
 * A heading whose words (or letters) rise out of an invisible baseline one
 * after another. The text stays plain text in the HTML, so search engines and
 * screen readers read it normally.
 */
export function RiseText({
  text,
  as = "h2",
  by = "word",
  stagger,
  delay = 0,
  className,
  onLoad = false,
}: {
  text: string;
  as?: ElementType;
  by?: "word" | "char";
  stagger?: number;
  delay?: number;
  className?: string;
  /** Play on page load instead of when scrolled into view (for the first screen). */
  onLoad?: boolean;
}) {
  const Tag = as;
  const MotionTag = motion.span;
  const pieces = by === "char" ? Array.from(text) : text.split(/\s+/).filter(Boolean);
  const trigger = onLoad
    ? { animate: "shown" }
    : { whileInView: "shown", viewport: inView };

  return (
    <Tag className={className}>
      <MotionTag
        className="block"
        variants={lineParent}
        custom={{ stagger: stagger ?? (by === "char" ? 0.045 : 0.07), delay }}
        initial="hidden"
        {...trigger}
      >
        {pieces.map((piece, i) => (
          <span key={i}>
            {/* Extra vertical room so Cyrillic descenders and Й/Ї marks aren't clipped. */}
            <span className="inline-block overflow-hidden align-bottom py-[0.12em] -my-[0.12em]">
              <motion.span className="inline-block will-change-transform" variants={lineChild}>
                {piece}
              </motion.span>
            </span>
            {by === "word" && i < pieces.length - 1 ? " " : null}
          </span>
        ))}
      </MotionTag>
    </Tag>
  );
}

/** Vertical drift tied to scroll position; zero when reduced motion is requested. */
export function useParallax(distance = 60): {
  ref: React.RefObject<HTMLDivElement>;
  y: MotionValue<number>;
} {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [distance, -distance]);
  return { ref, y };
}

/**
 * A photo that opens from the bottom up like a fresh cut, settling from a
 * slight zoom, then drifts gently with scroll.
 */
export function PhotoReveal({
  src,
  alt,
  className = "",
  imgClassName = "",
  width,
  height,
  delay = 0,
  parallax = 16,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  width?: number;
  height?: number;
  delay?: number;
  parallax?: number;
}) {
  const reduce = useReducedMotion();
  const { ref, y } = useParallax(parallax);

  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={inView}
      transition={{ duration: 1.2, ease: EASE, delay }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        width={width}
        height={height}
        style={{ y }}
        initial={reduce ? false : { scale: 1.18 }}
        whileInView={{ scale: 1.08 }}
        viewport={inView}
        transition={{ duration: 1.6, ease: EASE, delay }}
        className={`block w-full ${imgClassName}`}
      />
    </motion.div>
  );
}

/**
 * The coloured "paper" offset behind a photo. It starts hidden under the photo
 * and slides out once the photo has opened.
 */
export function PaperOffset({
  className,
  x,
  y,
  delay = 0.35,
}: {
  className: string;
  x: number;
  y: number;
  delay?: number;
}) {
  return (
    <motion.div
      aria-hidden="true"
      className={`absolute inset-0 ${className}`}
      initial={{ x: 0, y: 0 }}
      whileInView={{ x, y }}
      viewport={inView}
      transition={{ duration: 1, ease: EASE, delay }}
    />
  );
}

/** Thin reading-progress line along the top edge of the page. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-foreground"
      style={{ scaleX }}
    />
  );
}

/** Children appear one after another when the group scrolls into view. */
export function Stagger({
  children,
  className,
  gap = 0.1,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  gap?: number;
  as?: "div" | "ol" | "ul" | "dl";
}) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={inView}
      variants={{ hidden: {}, shown: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </Tag>
  );
}

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};
