import {
  Users,
  Car,
  Bell,
  FileSpreadsheet,
  LayoutDashboard,
  Filter,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const features = [
  {
    icon: Users,
    title: "Skapa och hantera förare",
    description:
      "Lägg till nya förare, tilldela behörigheter och inaktivera vid behov.",
  },
  {
    icon: Car,
    title: "Fullständigt fordonsregister",
    description:
      "Registrera bilar med regnr, modell, besiktningsdatum och mer.",
  },
  {
    icon: Bell,
    title: "Automatiska påminnelser",
    description:
      "Få notiser innan besiktning går ut så du aldrig missar en deadline.",
  },
  {
    icon: FileSpreadsheet,
    title: "Export till Excel",
    description: "Ladda ner skiftrapporter och fordonsdata som XLSX-filer.",
  },
  {
    icon: LayoutDashboard,
    title: "Översiktligt dashboard",
    description:
      "Se allt på ett ställe  förare, fordon, rapporter och kommande datum.",
  },
  {
    icon: Filter,
    title: "Filtrering och sökning",
    description:
      "Hitta snabbt rätt förare, fordon eller rapport med avancerade filter.",
  },
];

export function ForCarriersSection() {
  return (
    <section id="akerier" className="section-padding">
      <div className="section-container">
        <div className="text-center mb-12">
          <span className="hero-badge mb-4">För åkerier</span>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Digitalisera administrationen i ditt åkeri
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Taxidrift digitaliserar scheman, tidsrapportering, ersättningar och
            fordonsuppföljning. Dashboarden ger trafikledare full kontroll över
            förare, fordon och kommande deadlines i realtid. Boka en{" "}
            <a href="#kontakt" className="text-primary hover:underline">
              demo
            </a>{" "}
            för att se hur automatiseringarna fungerar i er miljö.
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full mb-12"
        >
          <CarouselContent className="-ml-4">
            {features.map((feature, index) => (
              <CarouselItem
                key={index}
                className="pl-4 basis-[85%] sm:basis-1/2 lg:basis-1/3"
              >
                <div className="group flex gap-4 p-6 bg-card rounded-xl border border-border hover:border-primary/30 hover:shadow-card-hover transition-all duration-300 h-full">
                  <div className="feature-icon flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center gap-2 mt-6">
            <CarouselPrevious className="static translate-y-0" />
            <CarouselNext className="static translate-y-0" />
          </div>
        </Carousel>

        <div className="text-center">
          <Button size="lg" asChild>
            <a href="https://app.taxidrift.se/">Logga in på dashboarden</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
