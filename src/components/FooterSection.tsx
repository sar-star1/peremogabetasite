import { Link } from "react-router-dom";
import { c } from "@/content";
import { RiseText } from "@/components/motion";
import { Decor, HangingBauble } from "@/christmas";

const FooterSection = () => {
  return (
    <footer className="relative overflow-hidden pt-16 pb-32 bg-foreground text-background">
      <Decor name="larchBranch" turn={8} className="-top-4 -left-16 w-64 md:w-96" />
      <Decor name="pineBranch" turn={-150} delay={0.3} className="hidden md:block -top-10 right-4 w-40" />
      <HangingBauble className="right-[18%]" thread={90} size={40} delay={0.2} />
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center">
          {/* Closing wordmark, rising letter by letter like the one on the first screen. */}
          <div className="font-display-black text-background uppercase leading-[0.85] text-[15vw] md:text-[9rem] lg:text-[11rem]">
            <RiseText as="span" by="char" text="PEREMOGA" className="block" stagger={0.035} />{" "}
            <RiseText as="span" by="char" text="BAKERY" className="block" stagger={0.035} delay={0.2} />
          </div>
          <p className="text-[11px] font-body uppercase tracking-[0.4em] text-background/50 mt-6 mb-10">
            {c("footer.tagline")}
          </p>

          <div className="flex items-center gap-8 mb-10">
            <a
              href="https://www.tiktok.com/@peremogabakery"
              target="_blank"
              rel="noopener noreferrer"
              className="text-background/70 hover:text-background transition-colors text-[11px] font-body uppercase tracking-[0.3em]"
            >
              TikTok
            </a>
            <a
              href="https://maps.app.goo.gl/QyoiGuZsLpDQeFmB9"
              target="_blank"
              rel="noopener noreferrer"
              className="text-background/70 hover:text-background transition-colors text-[11px] font-body uppercase tracking-[0.3em]"
            >
              Maps
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 mb-10">
            <Link
              to="/privacy"
              className="text-background/70 hover:text-background transition-colors text-[11px] font-body uppercase tracking-[0.3em]"
            >
              Конфіденційність
            </Link>
            <Link
              to="/terms"
              className="text-background/70 hover:text-background transition-colors text-[11px] font-body uppercase tracking-[0.3em]"
            >
              Умови використання
            </Link>
            <Link
              to="/cookies"
              className="text-background/70 hover:text-background transition-colors text-[11px] font-body uppercase tracking-[0.3em]"
            >
              Cookie
            </Link>
          </div>

          <div className="h-px w-16 bg-background/20 mb-6" />

          <p className="text-[11px] text-background/40 font-body uppercase tracking-[0.3em]">
            © {new Date().getFullYear()} Peremoga Bakery
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
