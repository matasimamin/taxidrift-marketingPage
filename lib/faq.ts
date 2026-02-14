export type FAQEntry = {
  question: string;
  answer: string;
};

export const faqEntries: FAQEntry[] = [
  // {
  //   question: "Funkar TaxiDrift för både iOS och Android?",
  //   answer:
  //     "Ja! TaxiDrift finns tillgängligt som app för iPhone (via App Store), Android (APK) och som webbdashboard för administratörer. Alla versioner delar samma funktioner för passrapportering och schemaläggning.",
  // },
  {
    question: "Kan jag exportera rapporter till Excel?",
    answer:
      "Absolut. Dashboarden exporterar skiftrapporter, ersättningar och fordonsdata till XLSX eller CSV för bokföring, lönehantering eller egna analyser.",
  },
  {
    question: "Hur fungerar påminnelser om besiktning?",
    answer:
      "När du lägger till ett fordon anger du besiktnings- och serviceintervall. TaxiDrift skickar automatiska notiser innan deadline så att fordon alltid är godkända och försäkrade.",
  },
  {
    question: "Är TaxiDrift GDPR-anpassat?",
    answer:
      "Ja, Taxidrift är byggt med dataskydd i fokus, följer GDPR och lagrar all data inom EU. Personuppgifter hanteras enligt gällande lagstiftning.",
  },
  {
    question: "Kan flera åkerier använda TaxiDrift?",
    answer:
      "Ja, Taxidrift stödjer flera åkerier och franchiseupplägg. Varje bolag får en separat miljö med egna förare, fordon, scheman och rapporter.",
  },
  {
    question: "Hur lägger jag till nya förare?",
    answer:
      "Som administratör lägger du till förare via dashboarden med namn, telefon, e-post och tilldelade fordon. Föraren får en inbjudan och kan börja rapportera pass direkt.",
  },
  {
    question: "Vad händer om en förare slutar?",
    answer:
      "Du inaktiverar föraren i dashboarden. Historiken sparas för revision och löneunderlag, men kontot kan inte längre logga in eller skapa nya rapporter.",
  },
  {
    question: "Finns det en gratisperiod?",
    answer:
      "Ja, du kan få en kostnadsfri demoperiod med onboarding. Fyll i formuläret under Kontakt så återkommer vi med tidsplan och prisbild.",
  },
];
