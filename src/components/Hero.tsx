import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import heroImage from "@/assets/hero-background.jpg";

const Hero = () => {
  const handleWhatsAppClick = () => {
    window.open("https://wa.me/244922840101?text=Olá! Gostaria de agendar uma tatuagem.", "_blank");
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Tattoo Artist Workspace"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-gradient" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
            Tatuagens com
            <span className="block mt-2">Significado</span>
          </h1>
          
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            Arte profissional na pele. Cada traço conta uma história.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button
              size="lg"
              onClick={handleWhatsAppClick}
              className="bg-white text-black hover:bg-white/90 text-base md:text-lg px-8 py-6"
            >
              <Phone className="h-5 w-5" />
              Agendar no WhatsApp
            </Button>
          </div>

          <div className="pt-8">
            <p className="text-white/80 text-sm">Alexandre Cover Tattoo</p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
