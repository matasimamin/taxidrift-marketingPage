import { Apple, Smartphone, QrCode } from "lucide-react";
import { Button } from "@/components/ui/button";

export function DownloadSection() {
  return (
    <section id="ladda-ner" className="section-padding bg-muted/50">
      <div className="section-container">
        <div className="text-center mb-16">
          <span className="hero-badge mb-4">Ladda ner</span>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Hämta TaxiDrift-appen
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Förare laddar ner appen för att rapportera arbetspass enkelt och
            snabbt. Tillgänglig för både iPhone och Android.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-3xl mx-auto">
          {/* iOS */}
          <div className="bg-card rounded-2xl border border-border p-6 lg:p-8 text-center hover:border-primary/30 hover:shadow-card-hover transition-all duration-300">
            <div className="w-16 h-16 rounded-2xl bg-foreground flex items-center justify-center mx-auto mb-6">
              <Apple className="w-8 h-8 text-background" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              Ladda ner för iPhone
            </h3>
            <p className="text-sm text-muted-foreground mb-6">
              Hämta appen från App Store för din iPhone eller iPad.
            </p>

            <Button size="lg" className="w-full mb-6" asChild>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <Apple className="w-5 h-5 mr-2" />
                App Store
              </a>
            </Button>

            <div className="flex flex-col items-center">
              <div className="w-32 h-32 bg-muted rounded-xl flex items-center justify-center mb-2">
                <QrCode className="w-16 h-16 text-muted-foreground" />
              </div>
              <span className="text-xs text-muted-foreground">
                Skanna QR-kod
              </span>
            </div>
          </div>

          {/* Android */}
          <div className="bg-card rounded-2xl border border-border p-6 lg:p-8 text-center hover:border-primary/30 hover:shadow-card-hover transition-all duration-300">
            <div className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center mx-auto mb-6">
              <Smartphone className="w-8 h-8 text-accent-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              Ladda ner för Android
            </h3>
            <p className="text-sm text-muted-foreground mb-6">
              Hämta APK-filen direkt för din Android-telefon.
            </p>

            <Button size="lg" variant="outline" className="w-full mb-6" asChild>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <Smartphone className="w-5 h-5 mr-2" />
                Ladda ner APK
              </a>
            </Button>

            <div className="flex flex-col items-center">
              <div className="w-32 h-32 bg-muted rounded-xl flex items-center justify-center mb-2">
                <QrCode className="w-16 h-16 text-muted-foreground" />
              </div>
              <span className="text-xs text-muted-foreground">
                Skanna QR-kod
              </span>
            </div>
          </div>
        </div>

        <p className="text-center text-sm text-muted-foreground mt-8">
          Behöver du hjälp med installationen?{" "}
          <a href="#kontakt" className="text-primary hover:underline">
            Kontakta oss
          </a>{" "}
          så guidar vi dig.
        </p>
      </div>
    </section>
  );
}
