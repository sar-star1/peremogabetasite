import { motion } from "framer-motion";
import { c } from "@/content";
import { GEO } from "@/seo/site";
import { EASE, RiseText, Stagger, staggerItem } from "@/components/motion";
import { Decor } from "@/christmas";

const schedule = [
  { day: c("contact.days1"), hours: c("contact.hours1") },
  { day: c("contact.days2"), hours: c("contact.hours2") },
];

const items = [
  {
    title: "Адреса",
    value: c("contact.address"),
    href: "https://maps.app.goo.gl/QyoiGuZsLpDQeFmB9",
    external: true,
  },
  {
    title: "Телефон",
    value: c("contact.phone"),
    href: `tel:+${c("contact.phone").replace(/\D/g, "")}`,
  },
  {
    title: "Email",
    value: c("contact.email"),
    href: `mailto:${c("contact.email")}`,
  },
];

const mapSrc = `https://www.google.com/maps?q=${GEO.latitude},${GEO.longitude}&z=16&hl=uk&output=embed`;

const ContactSection = () => {
  return (
    <section id="contact" className="relative overflow-hidden py-24 md:py-32 bg-background border-t border-border scroll-mt-20">
      <Decor name="pinecones" sway={0} className="hidden lg:block left-6 xl:left-16 top-16 w-40" />
      <div className="container mx-auto px-6">
        <RiseText
          text={c("contact.heading")}
          className="text-center mb-16 font-display-black text-foreground text-4xl md:text-6xl lg:text-7xl uppercase leading-[0.9]"
        />

        <div className="grid md:grid-cols-2 gap-16 max-w-5xl mx-auto">
          <Stagger className="space-y-8" gap={0.1}>
            {items.map(({ title, value, href, external }) => (
              <motion.div key={title} variants={staggerItem} className="border-t border-foreground pt-5">
                <h3 className="font-body text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-2">
                  {title}
                </h3>
                <a
                  href={href}
                  {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                  className="font-display-black text-foreground text-lg md:text-xl uppercase leading-tight hover:opacity-60 transition-opacity block break-words"
                >
                  {value}
                </a>
              </motion.div>
            ))}

            <motion.div variants={staggerItem} className="border-t border-foreground pt-5">
              <h3 className="font-body text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-3">
                Робочий час
              </h3>
              {schedule.map((s) => (
                <div key={s.day} className="flex justify-between gap-8 mb-1.5">
                  <span className="font-body text-xs uppercase tracking-[0.2em] text-muted-foreground">{s.day}</span>
                  <span className="font-body text-xs uppercase tracking-[0.2em] text-foreground">{s.hours}</span>
                </div>
              ))}
            </motion.div>
          </Stagger>

          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
            viewport={{ once: true, margin: "0px 0px -12% 0px" }}
            transition={{ duration: 1.2, ease: EASE }}
            className="m-map overflow-hidden h-80 md:h-auto min-h-[420px]"
          >
            <iframe
              src={mapSrc}
              width="100%"
              height="100%"
              style={{ border: 0, filter: "grayscale(1) contrast(1.05)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Peremoga Bakery на карті"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
