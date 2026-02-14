import {
  ArrowRight,
  Shield,
  FileSpreadsheet,
  Bell,
  CheckCircle,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const trustBadges = [
  { icon: Shield, label: "GDPR-anpassat" },
  { icon: FileSpreadsheet, label: "Export till Excel" },
  { icon: Bell, label: "Besiktningsnotiser" },
];

export function HeroSection() {
  return (
    <section className="relative pt-20 lg:pt-32 pb-12 lg:pb-24 overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute inset-0 -z-10"
        style={{ background: "var(--hero-gradient)" }}
      />
      <div className="hidden lg:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10" />

      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="hidden sm:inline-flex items-center gap-2 hero-badge mb-4 lg:mb-6 animate-fade-in">
              <CheckCircle className="w-4 h-4" />
              <span>Lita på av svenska taxiåkerier</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-4 lg:mb-6 animate-slide-up">
              Digitalisera hela{" "}
              <span className="gradient-text">taxi och åkeriverksamheten</span>
            </h1>

            <p className="text-base lg:text-xl text-muted-foreground mb-6 lg:mb-8 max-w-xl mx-auto lg:mx-0 animate-slide-up stagger-1">
              Taxidrift samlar tidsrapportering, schemaläggning, ersättningar
              och fordonshantering i ett verktyg så att förare, administratörer
              och trafikledare jobbar mot samma data utan pappersarbete.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 lg:gap-4 justify-center lg:justify-start mb-6 lg:mb-10 animate-slide-up stagger-2">
              <Button size="lg" asChild className="text-base px-6 lg:px-8">
                <a href="https://app.taxidrift.se/signup">
                  Kom igång <ChevronRight className="h-4 w-4" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="text-base px-6 lg:px-8"
              >
                <a href="#kontakt">Boka demo</a>
              </Button>
            </div>

            {/* Trust badges - hidden on mobile */}
            <div className="hidden sm:flex flex-wrap gap-3 lg:gap-4 justify-center lg:justify-start animate-slide-up stagger-3">
              {trustBadges.map((badge, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 px-3 lg:px-4 py-2 bg-card rounded-full border border-border text-sm"
                >
                  <badge.icon className="w-4 h-4 text-accent" />
                  <span className="text-muted-foreground">{badge.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Mockups - hidden on mobile */}
          <div className="hidden lg:block relative animate-slide-up stagger-2">
            <div className="relative z-10">
              {/* Dashboard mockup */}
              <div className="glass-card rounded-2xl p-4 lg:p-6 transform rotate-1 hover:rotate-0 transition-transform duration-500">
                <div className="bg-muted rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-3 h-3 rounded-full bg-destructive" />
                    <div className="w-3 h-3 rounded-full bg-accent" />
                    <div className="w-3 h-3 rounded-full bg-primary" />
                  </div>
                  <div className="space-y-3">
                    <div className="h-8 bg-background rounded-lg w-1/3" />
                    <div className="grid grid-cols-3 gap-3">
                      <div className="h-20 bg-background rounded-lg" />
                      <div className="h-20 bg-background rounded-lg" />
                      <div className="h-20 bg-background rounded-lg" />
                    </div>
                    <div className="h-32 bg-background rounded-lg" />
                  </div>
                </div>
              </div>

              {/* Phone mockup */}
              <div className="absolute -bottom-8 -left-16 w-56 glass-card rounded-3xl p-3 transform -rotate-6 hover:rotate-0 transition-transform duration-500 shadow-xl">
                <div className="bg-foreground rounded-2xl p-4 text-background">
                  <div className="flex justify-center mb-3">
                    <div className="w-16 h-1 bg-background/30 rounded-full" />
                  </div>
                  <div className="space-y-3">
                    <div className="h-4 bg-background/20 rounded w-2/3" />
                    <div className="h-12 bg-primary/30 rounded-lg" />
                    <div className="h-4 bg-background/20 rounded w-1/2" />
                    <div className="h-10 bg-accent/30 rounded-lg" />
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute top-10 right-0 w-20 h-20 bg-accent/20 rounded-full blur-2xl animate-pulse" />
            <div className="absolute bottom-20 left-0 w-32 h-32 bg-primary/20 rounded-full blur-2xl animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
}
