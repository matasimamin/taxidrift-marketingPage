import { Check, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const plans = [
  {
    name: 'Start',
    description: 'För mindre åkerier',
    price: '499',
    period: '/mån',
    features: [
      'Upp till 5 förare',
      'Upp till 5 fordon',
      'Skiftrapportering',
      'Besiktningspåminnelser',
      'Dashboard',
      'E-postsupport',
    ],
    cta: 'Kom igång',
    popular: false,
  },
  {
    name: 'Pro',
    description: 'För växande åkerier',
    price: '999',
    period: '/mån',
    features: [
      'Upp till 20 förare',
      'Upp till 20 fordon',
      'Allt i Start',
      'Export till Excel',
      'Avancerad filtrering',
      'Prioriterad support',
    ],
    cta: 'Kom igång',
    popular: true,
  },
  {
    name: 'Enterprise',
    description: 'För större åkerier',
    price: 'Offert',
    period: '',
    features: [
      'Obegränsat antal förare',
      'Obegränsat antal fordon',
      'Allt i Pro',
      'API-tillgång',
      'Dedikerad kontaktperson',
      'Anpassade integrationer',
    ],
    cta: 'Kontakta oss',
    popular: false,
  },
];

export function PricingSection() {
  return (
    <section id="priser" className="section-padding">
      <div className="section-container">
        <div className="text-center mb-8 lg:mb-16">
          <span className="hero-badge mb-4">Priser</span>
          <h2 className="text-2xl lg:text-4xl font-bold text-foreground mb-3 lg:mb-4">
            Enkla, transparenta priser
          </h2>
          <p className="text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto">
            Välj det paket som passar ditt åkeri.
          </p>
        </div>

        {/* Mobile: Only show Pro plan */}
        <div className="md:hidden">
          {plans.filter(p => p.popular).map((plan, index) => (
            <div
              key={index}
              className="relative p-6 rounded-2xl border bg-primary text-primary-foreground border-primary shadow-glow"
            >
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="px-3 py-1 text-xs font-semibold bg-accent text-accent-foreground rounded-full">
                  Populärast
                </span>
              </div>

              <div className="mb-4">
                <h3 className="text-xl font-semibold mb-1 text-primary-foreground">{plan.name}</h3>
                <p className="text-sm text-primary-foreground/80">{plan.description}</p>
              </div>

              <div className="mb-4">
                <span className="text-3xl font-bold text-primary-foreground">{plan.price} kr</span>
                <span className="text-sm text-primary-foreground/80">{plan.period}</span>
              </div>

              <ul className="space-y-2 mb-6">
                {plan.features.slice(0, 4).map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start gap-2">
                    <Check className="w-4 h-4 flex-shrink-0 text-accent" />
                    <span className="text-sm text-primary-foreground/90">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button className="w-full" variant="secondary" asChild>
                <a href="https://app.taxidrift.se/signup">
                  {plan.cta}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </Button>
            </div>
          ))}
          <p className="text-center text-sm text-muted-foreground mt-4">
            <a href="#kontakt" className="text-primary hover:underline">Se alla priser</a>
          </p>
        </div>

        {/* Desktop: Show all plans */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative p-6 lg:p-8 rounded-2xl border transition-all duration-300 ${
                plan.popular
                  ? 'bg-primary text-primary-foreground border-primary shadow-glow'
                  : 'bg-card border-border hover:border-primary/30 hover:shadow-card-hover'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-3 py-1 text-xs font-semibold bg-accent text-accent-foreground rounded-full">
                    Populärast
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3
                  className={`text-xl font-semibold mb-1 ${
                    plan.popular ? 'text-primary-foreground' : 'text-foreground'
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`text-sm ${
                    plan.popular ? 'text-primary-foreground/80' : 'text-muted-foreground'
                  }`}
                >
                  {plan.description}
                </p>
              </div>

              <div className="mb-6">
                <span
                  className={`text-4xl font-bold ${
                    plan.popular ? 'text-primary-foreground' : 'text-foreground'
                  }`}
                >
                  {plan.price === 'Offert' ? '' : `${plan.price} kr`}
                  {plan.price === 'Offert' && plan.price}
                </span>
                <span
                  className={`text-sm ${
                    plan.popular ? 'text-primary-foreground/80' : 'text-muted-foreground'
                  }`}
                >
                  {plan.period}
                </span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start gap-3">
                    <Check
                      className={`w-5 h-5 flex-shrink-0 ${
                        plan.popular ? 'text-accent' : 'text-accent'
                      }`}
                    />
                    <span
                      className={`text-sm ${
                        plan.popular ? 'text-primary-foreground/90' : 'text-muted-foreground'
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                className="w-full"
                variant={plan.popular ? 'secondary' : 'default'}
                asChild
              >
                <a href={plan.price === 'Offert' ? '#kontakt' : 'https://app.taxidrift.se/signup'}>
                  {plan.cta}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </Button>
            </div>
          ))}
        </div>

        <p className="hidden md:block text-center text-sm text-muted-foreground mt-8">
          Osäker på vilket paket som passar? <a href="#kontakt" className="text-primary hover:underline">Kontakta oss</a> för personlig rådgivning.
        </p>
      </div>
    </section>
  );
}
