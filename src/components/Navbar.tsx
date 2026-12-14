import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import peremogaLogo from "@/assets/peremoga-logo.jpg";
import { c } from "@/content";
import { EASE } from "@/components/motion";

const links = [
  { to: "/clients", label: "Меню" },
  { to: "/b2b", label: "Для закладів" },
  { to: "/standard-line", label: "Базова лінійка" },
  { to: "/#contact", label: "Контакти" },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `relative font-body text-[11px] uppercase tracking-[0.3em] text-foreground py-2 after:absolute after:left-0 after:bottom-0.5 after:h-px after:w-full after:bg-foreground after:origin-left after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.22,1,0.36,1)] ${
    isActive ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"
  }`;

/** revealOnScroll: hidden over the first screen (home page hero), slides in once you scroll past it. */
const Navbar = ({ revealOnScroll = false }: { revealOnScroll?: boolean }) => {
  const [scrolled, setScrolled] = useState(false);
  const [revealed, setRevealed] = useState(!revealOnScroll);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      if (revealOnScroll) setRevealed(window.scrollY > window.innerHeight * 0.6);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [revealOnScroll]);

  useEffect(() => {
    if (!revealed) setMobileOpen(false);
  }, [revealed]);

  return (
    <nav
      aria-label="Головна навігація Peremoga Bakery"
      className={`fixed top-0 left-0 right-0 z-50 transition-[padding,border-color,background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] border-b ${
        scrolled ? "bg-brand-blue border-border py-3" : "bg-background border-transparent py-5"
      } ${revealed ? "translate-y-0" : "-translate-y-full pointer-events-none"}`}
      aria-hidden={!revealed || undefined}
      // keeps hidden links out of the Tab order (React 18 has no typed `inert` prop)
      {...(!revealed ? ({ inert: "" } as Record<string, string>) : {})}
    >
      <div className="container mx-auto flex items-center justify-between gap-6 px-6">
        <Link to="/" className="flex items-center shrink-0" aria-label="Peremoga Bakery — на головну">
          <img
            src={peremogaLogo}
            alt="Peremoga Bakery"
            width={56}
            height={56}
            className={`w-auto object-contain mix-blend-multiply rounded-full transition-[height] duration-500 ${
              scrolled ? "h-10 md:h-11" : "h-12 md:h-14"
            }`}
          />
        </Link>

        <div className="hidden md:flex flex-1 justify-center gap-8 lg:gap-10">
          {links.map((l) =>
            l.to.includes("#") ? (
              <Link key={l.to} to={l.to} className={linkClass({ isActive: false })}>
                {l.label}
              </Link>
            ) : (
              <NavLink key={l.to} to={l.to} end className={linkClass}>
                {l.label}
              </NavLink>
            ),
          )}
        </div>

        <div className="hidden xl:flex flex-col leading-tight text-right shrink-0">
          <span className="font-body text-[11px] uppercase tracking-[0.18em] text-foreground">{c("nav.address")}</span>
          <span className="font-body text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{c("nav.hours")}</span>
        </div>

        {/* Mobile toggle: two lines that fold into a cross */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden relative -mr-2 h-11 w-11 text-foreground"
          aria-label={mobileOpen ? "Закрити меню" : "Відкрити меню"}
          aria-expanded={mobileOpen}
        >
          <span
            className={`absolute left-1/2 top-1/2 h-px w-6 -translate-x-1/2 bg-current transition-transform duration-300 ${
              mobileOpen ? "rotate-45" : "-translate-y-[4px]"
            }`}
          />
          <span
            className={`absolute left-1/2 top-1/2 h-px w-6 -translate-x-1/2 bg-current transition-transform duration-300 ${
              mobileOpen ? "-rotate-45" : "translate-y-[4px]"
            }`}
          />
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="md:hidden overflow-hidden bg-brand-blue border-t border-border"
          >
            <motion.div
              className="container mx-auto px-6 py-8 flex flex-col gap-5"
              initial="hidden"
              animate="shown"
              variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } } }}
            >
              {links.map((l) => (
                <motion.div
                  key={l.to}
                  variants={{ hidden: { opacity: 0, y: 14 }, shown: { opacity: 1, y: 0 } }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  <Link
                    to={l.to}
                    onClick={() => setMobileOpen(false)}
                    className="font-display-black text-foreground text-3xl uppercase leading-none"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                variants={{ hidden: { opacity: 0 }, shown: { opacity: 1 } }}
                className="mt-4 border-t border-border pt-5 flex flex-col gap-1"
              >
                <span className="font-body text-[12px] uppercase tracking-[0.18em] text-foreground">{c("nav.address")}</span>
                <span className="font-body text-[12px] uppercase tracking-[0.18em] text-muted-foreground">{c("nav.hours")}</span>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
