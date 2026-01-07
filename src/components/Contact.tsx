import { Phone, Instagram, Clock, Facebook, Youtube } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const contactInfo = [
  {
    icon: Phone,
    title: "WhatsApp",
    value: "+244 922 840 101",
    link: "https://wa.me/244922840101",
  },
  {
    icon: Instagram,
    title: "Instagram",
    value: "@alexandre_cover_tattoo",
    link: "https://www.instagram.com/alexandre_cover_tattoo/",
  },
  {
    icon: Facebook,
    title: "Facebook",
    value: "Alexandre Cover Tattoo",
    link: "https://www.facebook.com/alexandrecovertattoo/",
  },
  {
    icon: Youtube,
    title: "YouTube",
    value: "Alexandre Cover Tattoo",
    link: "https://www.youtube.com/@alexandrecovertattoo1898",
  },
  {
    icon: Clock,
    title: "Horário",
    value: "Segunda a Sábado",
    subtitle: "09:00 - 18:00",
  },
];

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Contactos</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Entre em contacto connosco para mais informações
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
          {contactInfo.map((info, index) => (
            <Card
              key={info.title}
              className="card-shadow hover:card-shadow-hover transition-smooth border-subtle animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                    <info.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{info.title}</h3>
                    {info.link ? (
                      <a
                        href={info.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-muted-foreground hover:text-primary transition-smooth"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-sm text-muted-foreground">{info.value}</p>
                    )}
                    {info.subtitle && (
                      <p className="text-xs text-muted-foreground mt-1">{info.subtitle}</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Google Maps Placeholder */}
        <div className="max-w-4xl mx-auto">
          <Card className="overflow-hidden card-shadow border-subtle">
            <div className="aspect-video bg-muted flex items-center justify-center">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3001.123456789!2d13.493!3d-14.917!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTTCsDU1JzAxLjIiUyAxM8KwMjknMzQuOCJF!5e0!3m2!1spt-PT!2sao!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização LAMBE INK TATUARIA"
              />
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
