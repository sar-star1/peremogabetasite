import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { c, plain } from "@/content";
import { Reveal, RiseText } from "@/components/motion";

const faqs = [1, 2, 3, 4, 5, 6].map((n) => ({
  q: plain(`home.faq.${n}.q`),
  a: plain(`home.faq.${n}.a`),
}));

const FAQSection = () => {
  return (
    <section id="faq" className="py-24 md:py-32 bg-background border-t border-border">
      <div className="container mx-auto px-6 max-w-3xl">
        <RiseText
          text={c("home.faq.heading")}
          className="text-center mb-16 font-display-black text-foreground text-4xl md:text-6xl uppercase leading-[0.9]"
        />

        <Reveal delay={0.15}>
        <Accordion type="single" collapsible className="border-t border-foreground">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="border-b border-foreground"
            >
              <AccordionTrigger className="font-display-black text-foreground text-sm md:text-base uppercase hover:no-underline py-6 text-left tracking-tight">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent forceMount className="font-body text-sm text-muted-foreground font-light leading-relaxed pb-6">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        </Reveal>
      </div>

    </section>
  );
};

export default FAQSection;
