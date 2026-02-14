import {
  ClipboardList,
  Users,
  Car,
  CalendarClock,
  LayoutDashboard,
  FileSpreadsheet,
  Shield,
  Bell,
  CalendarDays,
} from "lucide-react";

const features = [
  {
    icon: ClipboardList,
    title: "Skiftrapportering",
    description:
      "Förare rapporterar arbetspass direkt i appen med start- och sluttid.",
  },
  {
    icon: Users,
    title: "Förarregister",
    description:
      "Lägg till förare, hantera behörigheter och se alla på ett ställe.",
  },
  {
    icon: Car,
    title: "Fordonsregister",
    description:
      "Registrera bilar med all viktig information som regnr och modell.",
  },
  {
    icon: CalendarClock,
    title: "Besiktningsdatum",
    description:
      "Spara besiktningsdatum för varje fordon och få påminnelser i tid.",
  },
  {
    icon: Bell,
    title: "Automatiska påminnelser",
    description:
      "Få notiser innan besiktning går ut  undvik böter och stillestånd.",
  },
  {
    icon: LayoutDashboard,
    title: "Dashboard för åkerier",
    description: "Överblick i realtid över förare, fordon och skiftrapporter.",
  },
  {
    icon: FileSpreadsheet,
    title: "Export till Excel",
    description: "Ladda ner rapporter som XLSX-filer för bokföring och analys.",
  },
  {
    icon: CalendarDays,
    title: "Schemaläggning",
    description: "Planera och fördela pass smidigt med drag-and-drop-schema.",
  },
];

export function FeaturesSection() {
  return (
    <section id="funktioner" className="section-padding">
      <div className="section-container">
        <div className="text-center mb-16">
          <span className="hero-badge mb-4">Funktioner</span>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Allt du behöver för att sköta ditt åkeri
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            TaxiDrift samlar skiftrapportering, fordonshantering och påminnelser
            i en enkel plattform för både förare och åkerier.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`group p-4 lg:p-6 bg-card rounded-2xl border border-border hover:border-primary/30 hover:shadow-card-hover transition-all duration-300 ${
                index >= 4 ? "hidden sm:block" : ""
              }`}
            >
              <div className="feature-icon mb-3 lg:mb-4 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-5 h-5 lg:w-6 lg:h-6" />
              </div>
              <h3 className="font-semibold text-foreground mb-1 lg:mb-2 text-sm lg:text-base">
                {feature.title}
              </h3>
              <p className="text-xs lg:text-sm text-muted-foreground hidden sm:block">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
