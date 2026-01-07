import { Heart, Download, Instagram, Facebook, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const socialLinks = [
  {
    icon: Instagram,
    href: "https://www.instagram.com/alexandre_cover_tattoo/",
    label: "Instagram",
  },
  {
    icon: Facebook,
    href: "https://www.facebook.com/alexandrecovertattoo/",
    label: "Facebook",
  },
  {
    icon: Youtube,
    href: "https://www.youtube.com/@alexandrecovertattoo1898",
    label: "YouTube",
  },
];

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center space-y-4">
          <div className="flex items-center gap-3">
            <img src={logo} alt="LAMBE INK" className="h-8 w-8" />
            <div>
              <h3 className="font-bold text-lg">LAMBE INK TATUARIA</h3>
              <p className="text-xs opacity-80">Alexandre Cover Tattoo</p>
            </div>
          </div>

          <div className="flex flex-col items-center text-center space-y-2 text-sm opacity-80">
            <p>+244 922 840 101</p>
          </div>

          {/* Social Links */}
          <div className="flex gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-smooth"
                aria-label={social.label}
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>

          {/* Install Button */}
          <Button
            variant="secondary"
            size="sm"
            onClick={() => (window.location.href = "/install")}
            className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
          >
            <Download className="h-4 w-4" />
            Instalar App
          </Button>

          <div className="border-t border-primary-foreground/20 w-full max-w-md pt-4 text-center">
            <p className="text-xs flex items-center justify-center gap-1">
              © 2024 LAMBE INK TATUARIA - Todos os direitos reservados
            </p>
            <p className="text-xs mt-2 flex items-center justify-center gap-1 opacity-70">
              Feito com <Heart className="h-3 w-3 fill-current" /> em Lovable
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
