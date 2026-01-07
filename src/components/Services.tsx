import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { TattooCalculator } from "./TattooCalculator";
import { EarringsCalculator } from "./EarringsCalculator";
import tatuagensImg from "@/assets/service-tatuagens.jpeg";
import cauterizacaoImg from "@/assets/service-cauterizacao.jpeg";
import remocaoLaserImg from "@/assets/service-remocao-laser.jpeg";
import micropigmentacaoImg from "@/assets/service-micropigmentacao.jpeg";
import piercingImg from "@/assets/service-piercing.jpeg";
import brincosImg from "@/assets/service-brincos.jpeg";
import alargadoresImg from "@/assets/service-alargadores.jpeg";
import retoquesImg from "@/assets/service-retoques.jpeg";

const services = [
  {
    image: tatuagensImg,
    title: "Tatuagens",
    description: "Pequenas, médias e grandes. Desenhos personalizados e cover-up.",
    price: "A partir de 20.000 Akz",
  },
  {
    image: cauterizacaoImg,
    title: "Cauterização",
    description: "Remoção de verrugas com técnica profissional.",
    price: "30.000 Akz",
  },
  {
    image: remocaoLaserImg,
    title: "Remoção a Laser",
    description: "Remoção de tatuagens indesejadas com tecnologia laser.",
    price: "25.000 Akz/sessão",
  },
  {
    image: micropigmentacaoImg,
    title: "Micropigmentação",
    description: "Sobrancelhas, lábios e olhos com técnica avançada.",
    price: "40.000 Akz/sessão",
  },
  {
    image: piercingImg,
    title: "Piercing",
    description: "Aplicação profissional em qualquer parte do corpo.",
    price: "5.000 - 10.000 Akz",
  },
  {
    image: brincosImg,
    title: "Aplicação de Brincos",
    description: "Aplicação com garantia ou material em prata.",
    price: "6.000 - 10.000 Akz",
  },
  {
    image: alargadoresImg,
    title: "Alargadores",
    description: "Expansão profissional e segura de furos.",
    price: "25.000 Akz",
  },
  {
    image: retoquesImg,
    title: "Retoques",
    description: "Renovação de tatuagens antigas ou desbotadas.",
    price: "Sob consulta",
  },
];

const Services = () => {
  const [tattooCalculatorOpen, setTattooCalculatorOpen] = useState(false);
  const [earringsCalculatorOpen, setEarringsCalculatorOpen] = useState(false);

  const handleServiceClick = (title: string) => {
    if (title === "Tatuagens") {
      setTattooCalculatorOpen(true);
    } else if (title === "Aplicação de Brincos") {
      setEarringsCalculatorOpen(true);
    }
  };

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Nossos Serviços</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Especialistas em arte corporal com técnicas profissionais e equipamentos de última geração
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const isClickable = service.title === "Tatuagens" || service.title === "Aplicação de Brincos";
            
            return (
              <Card
                key={service.title}
                className={`card-shadow hover:card-shadow-hover transition-smooth border-subtle animate-fade-in ${
                  isClickable ? "cursor-pointer hover:border-primary/50" : ""
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => isClickable && handleServiceClick(service.title)}
              >
                <CardContent className="p-6">
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className="w-20 h-20 rounded-full overflow-hidden ring-2 ring-primary/20 hover:ring-primary/40 transition-smooth">
                      <img 
                        src={service.image} 
                        alt={service.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2 flex items-center justify-center gap-2">
                        {service.title}
                        {isClickable && (
                          <span className="text-[10px] text-primary font-normal">(clique)</span>
                        )}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-3">{service.description}</p>
                      <p className="text-sm font-semibold">{service.price}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      <TattooCalculator open={tattooCalculatorOpen} onOpenChange={setTattooCalculatorOpen} />
      <EarringsCalculator open={earringsCalculatorOpen} onOpenChange={setEarringsCalculatorOpen} />
    </section>
  );
};

export default Services;
