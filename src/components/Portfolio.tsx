import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import portfolioTatuagens1 from "@/assets/portfolio-tatuagens-1.jpeg";
import portfolioTatuagens2 from "@/assets/portfolio-tatuagens-2.jpeg";
import portfolioTatuagens3 from "@/assets/portfolio-tatuagens-3.jpeg";
import portfolioTatuagens4 from "@/assets/portfolio-tatuagens-4.jpeg";
import portfolioPiercings from "@/assets/portfolio-piercings.jpeg";
import portfolioMicropigmentacao from "@/assets/portfolio-micropigmentacao.jpeg";
import portfolioAlargadores from "@/assets/portfolio-alargadores.jpeg";
import portfolioRemocaoLaser from "@/assets/portfolio-remocao-laser.jpeg";
import portfolioBrincos from "@/assets/portfolio-brincos.jpeg";

const portfolioImages = [
  { src: portfolioTatuagens1, alt: "Tatuagem de flores no ombro", category: "Tatuagens" },
  { src: portfolioTatuagens2, alt: "Tatuagem no braço", category: "Tatuagens" },
  { src: portfolioTatuagens3, alt: "Tatuagem de águia nas costas", category: "Tatuagens" },
  { src: portfolioTatuagens4, alt: "Tatuagem de rosa no pescoço", category: "Tatuagens" },
  { src: portfolioPiercings, alt: "Piercing no nariz", category: "Piercings" },
  { src: portfolioMicropigmentacao, alt: "Micropigmentação de sobrancelhas", category: "Micropigmentação" },
  { src: portfolioAlargadores, alt: "Alargadores na orelha", category: "Alargadores" },
  { src: portfolioRemocaoLaser, alt: "Remoção de tatuagem a laser", category: "Remoção a Laser" },
  { src: portfolioBrincos, alt: "Aplicação de brincos", category: "Brincos" },
];

const Portfolio = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="portfolio" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Portfólio</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Alguns dos nossos trabalhos mais recentes
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {portfolioImages.map((image, index) => (
            <div
              key={index}
              className="group relative aspect-square overflow-hidden rounded-lg card-shadow hover:card-shadow-hover transition-smooth cursor-pointer animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => setSelectedImage(image.src)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-smooth">
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white font-medium">{image.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Fullscreen Dialog */}
        <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="max-w-4xl p-0 bg-black border-0">
            {selectedImage && (
              <img
                src={selectedImage}
                alt="Portfolio item"
                className="w-full h-auto"
              />
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default Portfolio;
