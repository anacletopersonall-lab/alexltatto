import { useState } from "react";
import { Menu, X, Phone, Home, Scissors, DollarSign, ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  const menuItems = [
    { id: "home", label: "Home" },
    { id: "services", label: "Serviços" },
    { id: "prices", label: "Preços" },
    { id: "portfolio", label: "Portfólio" },
    { id: "booking", label: "Agendamento" },
    { id: "contact", label: "Contactos" },
  ];

  const mobileNavItems = [
    { id: "home", label: "Início", icon: Home },
    { id: "services", label: "Serviços", icon: Scissors },
    { id: "prices", label: "Preços", icon: DollarSign },
    { id: "portfolio", label: "Portfólio", icon: ImageIcon },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => scrollToSection("home")} className="flex items-center gap-3">
            <img 
              src={logo} 
              alt="ALEXANDRE TATUADOR" 
              className="h-12 w-12 rounded-full object-cover border-2 border-primary/20 hover:border-primary/40 transition-smooth" 
            />
            <div className="text-left hidden sm:block">
              <h1 className="text-lg font-bold leading-none">LAMBE INK</h1>
              <p className="text-xs text-muted-foreground">TATUARIA</p>
            </div>
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-sm font-medium hover:text-primary transition-smooth"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Social Icons & Mobile Menu Button */}
          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/244922840101"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:block"
            >
              <Button size="sm" variant="secondary">
                <Phone className="h-4 w-4" />
                WhatsApp
              </Button>
            </a>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3 animate-fade-in">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left py-2 px-4 hover:bg-muted rounded-lg transition-smooth"
              >
                {item.label}
              </button>
            ))}
            <a
              href="https://wa.me/244922840101"
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Button size="sm" variant="secondary" className="w-full">
                <Phone className="h-4 w-4" />
                WhatsApp
              </Button>
            </a>
          </div>
        )}
      </nav>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-t border-border shadow-elegant">
        <div className="flex items-center justify-around py-2 px-2">
          {mobileNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="flex flex-col items-center gap-1 px-4 py-2 hover:text-primary transition-smooth group"
              >
                <Icon className="h-5 w-5 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
                <span className="text-[10px] font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </header>
  );
};

export default Header;
