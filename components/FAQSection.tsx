import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqEntries } from "@/lib/faq";

export function FAQSection() {
  return (
    <section id="faq" className="section-padding bg-muted/50">
      <div className="section-container">
        <div className="text-center mb-8 lg:mb-16">
          <span className="hero-badge mb-4">FAQ</span>
          <h2 className="text-2xl lg:text-4xl font-bold text-foreground mb-3 lg:mb-4">
            Vanliga frågor
          </h2>
          <p className="text-sm lg:text-lg text-muted-foreground max-w-2xl mx-auto">
            <a href="#kontakt" className="text-primary hover:underline">
              Kontakta oss
            </a>{" "}
            om du har frågor.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion
            type="single"
            collapsible
            className="space-y-3 lg:space-y-4"
          >
            {faqEntries.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className={`bg-card border border-border rounded-xl px-4 lg:px-6 data-[state=open]:border-primary/30 ${
                  index >= 4 ? "hidden md:block" : ""
                }`}
              >
                <AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline py-3 lg:py-4 text-sm lg:text-base">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-3 lg:pb-4 text-sm">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
