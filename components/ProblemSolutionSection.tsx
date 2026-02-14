import {
  X,
  Check,
  AlertTriangle,
  Clock,
  FileX,
  ArrowRight,
} from "lucide-react";

const problems = [
  {
    icon: AlertTriangle,
    title: "Missade besiktningsdatum",
    description:
      "Svårt att hålla koll på när varje fordon ska besiktas  leder till böter och stillestånd.",
  },
  {
    icon: Clock,
    title: "Manuell skiftrapportering",
    description:
      "Papperslappar, SMS eller mejl som lätt försvinner och tar tid att sammanställa.",
  },
  {
    icon: FileX,
    title: "Bristande överblick",
    description:
      "Svårt att se vilka förare som arbetat och vilka fordon som är i bruk.",
  },
];

const solutions = [
  {
    title: "Automatiska påminnelser",
    description:
      "Få notiser i god tid innan besiktningsdatum för varje fordon.",
  },
  {
    title: "Digital rapportering",
    description:
      "Förare rapporterar arbetspass direkt i mobilen  data sparas automatiskt.",
  },
  {
    title: "Realtidsöversikt",
    description:
      "Se alla förare, fordon och rapporter i ett och samma dashboard.",
  },
];

export function ProblemSolutionSection() {
  return (
    <section className="section-padding bg-muted/50 hidden md:block">
      <div className="section-container">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Från kaos till kontroll
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Många taxiåkerier kämpar med manuella processer och riskerar böter.
            TaxiDrift automatiserar det som tidigare tog timmar.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          {/* Problems */}
          <div className="space-y-4 lg:space-y-6">
            <div className="flex items-center gap-3 mb-6 lg:mb-8">
              <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center">
                <X className="w-5 h-5 text-destructive" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                Vanliga problem
              </h3>
            </div>

            {problems.map((problem, index) => (
              <div
                key={index}
                className="flex gap-4 p-4 lg:p-5 bg-card rounded-xl border border-border hover:border-destructive/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center flex-shrink-0">
                  <problem.icon className="w-5 h-5 text-destructive" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">
                    {problem.title}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {problem.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Arrow */}
          <div className="hidden lg:flex items-center justify-center absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <ArrowRight className="w-8 h-8 text-muted-foreground" />
          </div>

          {/* Solutions */}
          <div className="space-y-4 lg:space-y-6">
            <div className="flex items-center gap-3 mb-6 lg:mb-8">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                <Check className="w-5 h-5 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                TaxiDrift-lösningen
              </h3>
            </div>

            {solutions.map((solution, index) => (
              <div
                key={index}
                className="flex gap-4 p-4 lg:p-5 bg-card rounded-xl border border-border hover:border-accent/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Check className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">
                    {solution.title}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {solution.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
