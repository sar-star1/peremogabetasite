import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { c } from "@/content";
import { EASE, RiseText, Stagger, staggerItem } from "@/components/motion";
import { Decor } from "@/christmas";

type Tile = {
  to: string;
  title: string;
  image: string;
  alt: string;
};

const defaultTiles: Tile[] = [
  {
    to: "/b2b",
    title: c("home.tiles.1.title"),
    image: c("home.tiles.1.image"),
    alt: "Авторська випічка Supreme для кав'ярень та ресторанів",
  },
  {
    to: "/clients",
    title: c("home.tiles.2.title"),
    image: c("home.tiles.2.image"),
    alt: "Свіжий крафтовий хліб у пекарні Перемога, Київ",
  },
  {
    to: "/standard-line",
    title: c("home.tiles.3.title"),
    image: c("home.tiles.3.image"),
    alt: "Стандартизована лінійка випічки пекарні Перемога",
  },
];

const offsets = ["bg-pastel-peach", "bg-pastel-blue", "bg-pastel-lime"];

interface CategoryTilesProps {
  tiles?: Tile[];
  heading?: string;
  className?: string;
}

const CategoryTiles = ({
  tiles = defaultTiles,
  heading = "Інші напрямки пекарні",
  className = "",
}: CategoryTilesProps) => {
  return (
    <section className={`py-20 md:py-28 bg-background ${className}`}>
      <div className="container relative mx-auto px-6">
        <Decor name="treeVintage" className="hidden md:block right-6 -top-6 w-28 lg:w-36" sway={0} />
        <RiseText
          text={heading}
          className="mb-16 max-w-3xl font-display-black text-foreground text-4xl md:text-6xl lg:text-7xl uppercase leading-[0.9]"
        />

        <Stagger className="m-tiles grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10" gap={0.14}>
          {tiles.map((tile, i) => (
            <motion.div key={tile.to} variants={staggerItem} className={i % 2 === 1 ? "md:mt-16" : ""}>
              <Link to={tile.to} className="group block">
                <div className="relative mb-6">
                  {/* Pastel paper slides out from under the photo once it has risen. */}
                  <motion.div
                    aria-hidden="true"
                    className={`absolute inset-0 ${offsets[i % offsets.length]}`}
                    variants={{ hidden: { x: 0, y: 0 }, shown: { x: -12, y: 12 } }}
                    transition={{ duration: 1, ease: EASE, delay: 0.3 + i * 0.14 }}
                  />
                  <div className="relative overflow-hidden">
                    <img
                      src={tile.image}
                      alt={tile.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full aspect-[4/5] object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                    />
                  </div>
                </div>
                <h3 className="font-display-black text-foreground text-xl md:text-2xl uppercase leading-tight">
                  {tile.title}
                </h3>
                <span className="link-line inline-block mt-4 font-body text-[11px] uppercase tracking-[0.3em] text-foreground pb-1">
                  {c("home.tiles.more")}
                </span>
              </Link>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
};

export default CategoryTiles;
