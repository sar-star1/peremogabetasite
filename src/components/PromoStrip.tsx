import { Link } from "react-router-dom";
import { PaperOffset, PhotoReveal, Reveal, RiseText } from "@/components/motion";

interface PromoStripProps {
  title: string;
  description: string | React.ReactNode;
  image: string;
  imageAlt: string;
  ctaLabel?: string;
  ctaHref?: string;
  ctaExternal?: boolean;
  reverse?: boolean;
  /** Which pastel offset colour to use (cycles through the palette). */
  accent?: number;
  /** Optional seasonal decoration laid over the photo corner. */
  decor?: React.ReactNode;
  /** Section background in the logo's blue instead of white. */
  blue?: boolean;
}

// Pastel offset colours for an editorial feel; pages pass `accent` per strip.
const pastelPalette = ["bg-pastel-peach", "bg-pastel-blue", "bg-pastel-lime", "bg-pastel-lavender"];

const ctaClass = "link-line inline-block mt-8 font-body text-[11px] uppercase tracking-[0.3em] text-foreground pb-1 self-start";

const PromoStrip = ({
  title,
  description,
  image,
  imageAlt,
  ctaLabel,
  ctaHref,
  ctaExternal = false,
  reverse = false,
  accent = 0,
  decor,
  blue = false,
}: PromoStripProps) => {
  const pastel = pastelPalette[accent % pastelPalette.length];

  const cta = ctaLabel && ctaHref ? (
    ctaExternal ? (
      <a href={ctaHref} target="_blank" rel="noopener noreferrer" className={ctaClass}>
        {ctaLabel}
      </a>
    ) : (
      <Link to={ctaHref} className={ctaClass}>
        {ctaLabel}
      </Link>
    )
  ) : null;

  return (
    <section className={`py-20 md:py-28 ${blue ? "bg-brand-blue" : "bg-background"} overflow-x-clip`}>
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center max-w-6xl mx-auto">
          <div className={`m-promo-photo relative ${reverse ? "md:order-2" : ""}`}>
            <PaperOffset className={pastel} x={reverse ? 16 : -16} y={reverse ? -16 : 16} />
            <PhotoReveal
              src={image}
              alt={imageAlt}
              className="bg-background"
              imgClassName="aspect-square object-contain"
            />
            {decor}
          </div>

          <div className={`flex flex-col ${reverse ? "md:order-1" : ""}`}>
            <RiseText
              text={title}
              className="font-display-black text-foreground text-4xl md:text-5xl lg:text-6xl leading-[0.95] uppercase mb-6"
            />
            <Reveal delay={0.25} className="flex flex-col">
              <div className="text-muted-foreground text-sm md:text-base font-light leading-[1.8] space-y-4 max-w-md">
                {typeof description === "string" ? <p>{description}</p> : description}
              </div>
              {cta}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoStrip;
