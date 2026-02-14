import {
  Smartphone,
  Clock,
  History,
  LogIn,
  CheckCircle,
  CalendarDays,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const benefits = [
  {
    icon: Clock,
    text: "Rapportera pass snabbt direkt i mobilen",
  },
  {
    icon: History,
    text: "Se dina tidigare rapporter och historik",
  },
  {
    icon: LogIn,
    text: "Enkel inloggning med e-post eller telefon",
  },
  {
    icon: CalendarDays,
    text: "Kolla dina kommande pass och schemaändringar i realtid.",
  },
  // {
  //   icon: Smartphone,
  //   text: "Fungerar på både iOS och Android",
  // },
];

const steps = [
  {
    number: "01",
    title: "Logga in",
    description: "Öppna appen och logga in med dina uppgifter från åkeriet.",
  },
  {
    number: "02",
    title: "Rapportera skift",
    description: "Ange start- och sluttid för ditt arbetspass.",
  },
  {
    number: "03",
    title: "Klart!",
    description: "Din rapport sparas och visas direkt för åkeriet.",
  },
];

export function ForDriversSection() {
  return (
    <section id="forare" className="section-padding bg-muted/50">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Content */}
          <div>
            <span className="hero-badge mb-4">För förare</span>
            <h2 className="text-2xl lg:text-4xl font-bold text-foreground mb-4 lg:mb-6">
              Rapportera pass, schema och ersättningar i mobilen
            </h2>
            <p className="text-base lg:text-lg text-muted-foreground mb-6 lg:mb-8">
              Taxidrift låter förare starta och avsluta pass, följa scheman och
              kontrollera ersättningar direkt i appen. All data synkas mot
              åkeriets{" "}
              <a href="#akerier" className="text-primary hover:underline">
                dashboard
              </a>{" "}
              i realtid så att löner och fakturor blir rätt.
            </p>

            <div className="space-y-3 lg:space-y-4 mb-6 lg:mb-8">
              {benefits.slice(0, 2).map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <benefit.icon className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-foreground text-sm lg:text-base">
                    {benefit.text}
                  </span>
                </div>
              ))}
              {benefits.slice(2).map((benefit, index) => (
                <div
                  key={index + 2}
                  className="hidden md:flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <benefit.icon className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-foreground text-sm lg:text-base">
                    {benefit.text}
                  </span>
                </div>
              ))}
            </div>

            <Button asChild>
              <a href="#ladda-ner">Ladda ner appen</a>
            </Button>
          </div>

          {/* How it works - hidden on mobile */}
          <div className="hidden lg:block bg-card rounded-2xl border border-border p-6 lg:p-8">
            <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-accent" />
              Så funkar det
            </h3>

            <div className="space-y-6">
              {steps.map((step, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <span className="text-sm font-bold text-primary">
                        {step.number}
                      </span>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">
                      {step.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="hidden sm:block absolute ml-6 mt-12 w-px h-8 bg-border" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
