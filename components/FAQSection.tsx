import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'Funkar TaxiKoll för både iOS och Android?',
    answer:
      'Ja! TaxiKoll finns tillgängligt som app för iPhone (via App Store) och för Android (APK-fil). Båda versionerna har samma funktionalitet för förare att rapportera sina arbetspass.',
  },
  {
    question: 'Kan jag exportera rapporter till Excel?',
    answer:
      'Absolut. I dashboarden kan du enkelt exportera skiftrapporter och fordonsdata till XLSX-format. Perfekt för bokföring, lönehantering eller egen analys.',
  },
  {
    question: 'Hur fungerar påminnelser om besiktning?',
    answer:
      'När du lägger till ett fordon kan du ange besiktningsdatum. TaxiKoll skickar automatiskt påminnelser via notifikationer i god tid innan datumet går ut, så du aldrig missar en deadline.',
  },
  {
    question: 'Är TaxiKoll GDPR-anpassat?',
    answer:
      'Ja, TaxiKoll är byggt med dataskydd i fokus och följer GDPR. All data lagras säkert och vi behandlar personuppgifter enligt gällande lagstiftning.',
  },
  {
    question: 'Kan flera åkerier använda TaxiKoll?',
    answer:
      'Ja, TaxiKoll stödjer flera åkerier (multi-tenant). Varje åkeri har sin egen separata miljö med egna förare, fordon och rapporter.',
  },
  {
    question: 'Hur lägger jag till nya förare?',
    answer:
      'Som åkeri-admin kan du enkelt lägga till nya förare via dashboarden. Ange namn, e-post eller telefonnummer så får föraren en inbjudan att ladda ner appen och logga in.',
  },
  {
    question: 'Vad händer om en förare slutar?',
    answer:
      'Du kan enkelt inaktivera en förare i dashboarden. Alla historiska rapporter sparas, men föraren kan inte längre logga in eller skapa nya rapporter.',
  },
  {
    question: 'Finns det en gratisperiod?',
    answer:
      'Ja, vi erbjuder en kostnadsfri testperiod så du kan utvärdera TaxiKoll innan du bestämmer dig. Kontakta oss för att komma igång!',
  },
];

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
            <a href="#kontakt" className="text-primary hover:underline">Kontakta oss</a> om du har frågor.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-3 lg:space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className={`bg-card border border-border rounded-xl px-4 lg:px-6 data-[state=open]:border-primary/30 ${
                  index >= 4 ? 'hidden md:block' : ''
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
