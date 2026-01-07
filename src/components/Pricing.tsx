import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

const pricingTiers = [
  {
    title: "Tatuagens Pequenas",
    price: "20.000",
    description: "Até 5cm",
    features: ["Design minimalista", "Execução rápida", "Ideal para primeira tattoo"],
  },
  {
    title: "Tatuagens Médias",
    price: "30.000 - 35.000",
    description: "5cm - 15cm",
    features: ["Mais detalhes", "Design personalizado", "Tempo médio de execução"],
    popular: true,
  },
  {
    title: "Tatuagens Grandes",
    price: "100.000+",
    description: "Acima de 15cm",
    features: ["Arte elaborada", "Sessões múltiplas", "Resultado profissional"],
  },
];

const additionalServices = [
  { name: "Micropigmentação", price: "40.000 Akz/sessão" },
  { name: "Remoção a Laser", price: "25.000 Akz/sessão" },
  { name: "Cauterização", price: "30.000 Akz" },
  { name: "Piercing", price: "5.000 - 10.000 Akz" },
  { name: "Alargadores", price: "25.000 Akz" },
];

const Pricing = () => {
  return (
    <section id="prices" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Preços</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Valores transparentes para você planejar sua arte
          </p>
        </div>

        {/* Main Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {pricingTiers.map((tier, index) => (
            <Card
              key={tier.title}
              className={`card-shadow hover:card-shadow-hover transition-smooth border-subtle relative animate-fade-in ${
                tier.popular ? "border-primary border-2" : ""
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge variant="default" className="bg-primary text-primary-foreground">
                    Mais Popular
                  </Badge>
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-center">
                  <h3 className="text-xl font-semibold mb-2">{tier.title}</h3>
                  <p className="text-3xl font-bold">{tier.price}</p>
                  <p className="text-sm text-muted-foreground mt-1">Akz</p>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-sm text-muted-foreground mb-4">{tier.description}</p>
                <ul className="space-y-2">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-primary flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Services */}
        <div className="max-w-3xl mx-auto">
          <Card className="card-shadow border-subtle">
            <CardHeader>
              <CardTitle className="text-center">Serviços Adicionais</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {additionalServices.map((service) => (
                  <div
                    key={service.name}
                    className="flex justify-between items-center p-3 bg-muted/50 rounded-lg"
                  >
                    <span className="text-sm font-medium">{service.name}</span>
                    <span className="text-sm text-muted-foreground">{service.price}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground italic">
            * O valor final depende do tamanho, complexidade e tempo de execução.
            <br />
            Entre em contacto para um orçamento personalizado.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
