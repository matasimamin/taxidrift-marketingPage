import {
  Users,
  Car,
  CalendarClock,
  ClipboardList,
  Download,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { icon: Users, label: "Förare", value: "24" },
  { icon: Car, label: "Fordon", value: "18" },
  { icon: CalendarClock, label: "Kommande besiktningar", value: "3" },
  { icon: ClipboardList, label: "Rapporter denna vecka", value: "156" },
];

const upcomingInspections = [
  { reg: "ABC 123", date: "2024-02-15", daysLeft: 5 },
  { reg: "XYZ 789", date: "2024-02-20", daysLeft: 10 },
  { reg: "DEF 456", date: "2024-02-28", daysLeft: 18 },
];

const recentReports = [
  { driver: "Anna Andersson", date: "2024-02-10", hours: "8h" },
  { driver: "Erik Eriksson", date: "2024-02-10", hours: "10h" },
  { driver: "Maria Svensson", date: "2024-02-09", hours: "6h" },
];

export function DashboardPreviewSection() {
  return (
    <section
      id="dashboard"
      className="section-padding bg-muted/50 hidden md:block"
    >
      <div className="section-container">
        <div className="text-center mb-12 lg:mb-16">
          <span className="hero-badge mb-4">Dashboard</span>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Allt på ett ställe
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            TaxiDrift-dashboarden ger dig en komplett översikt över ditt åkeri.
          </p>
        </div>

        {/* Dashboard mockup */}
        <div className="glass-card rounded-2xl p-6 lg:p-8 mb-8">
          {/* Header */}
          <div className="flex items-center justify-between gap-4 mb-6 lg:mb-8">
            <div>
              <h3 className="text-xl font-semibold text-foreground">
                Översikt
              </h3>
              <p className="text-sm text-muted-foreground">
                Välkommen tillbaka!
              </p>
            </div>
            <Button variant="outline" className="w-fit">
              <Download className="w-4 h-4 mr-2" />
              Exportera till Excel
            </Button>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6 lg:mb-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="p-4 bg-background rounded-xl border border-border"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <stat.icon className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {stat.label}
                  </span>
                </div>
                <p className="text-2xl font-bold text-foreground">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          {/* Two columns */}
          <div className="grid lg:grid-cols-2 gap-4 lg:gap-6">
            {/* Upcoming inspections */}
            <div className="p-4 bg-background rounded-xl border border-border">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-foreground">
                  Kommande besiktningar
                </h4>
                <CalendarClock className="w-5 h-5 text-muted-foreground" />
              </div>
              <div className="space-y-3">
                {upcomingInspections.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between py-2 border-b border-border last:border-0"
                  >
                    <div>
                      <span className="font-medium text-foreground">
                        {item.reg}
                      </span>
                      <p className="text-xs text-muted-foreground">
                        {item.date}
                      </p>
                    </div>
                    <span
                      className={`text-sm font-medium ${
                        item.daysLeft <= 7
                          ? "text-destructive"
                          : "text-muted-foreground"
                      }`}
                    >
                      {item.daysLeft} dagar kvar
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent reports */}
            <div className="p-4 bg-background rounded-xl border border-border">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-foreground">
                  Senaste rapporter
                </h4>
                <ClipboardList className="w-5 h-5 text-muted-foreground" />
              </div>
              <div className="space-y-3">
                {recentReports.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between py-2 border-b border-border last:border-0"
                  >
                    <div>
                      <span className="font-medium text-foreground">
                        {item.driver}
                      </span>
                      <p className="text-xs text-muted-foreground">
                        {item.date}
                      </p>
                    </div>
                    <span className="text-sm font-medium text-primary">
                      {item.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Button size="lg" asChild>
            <a href="https://app.taxidrift.se/">
              Logga in på dashboard
              <ArrowRight className="w-5 h-5 ml-2" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
