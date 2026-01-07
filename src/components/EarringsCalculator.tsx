import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { MessageCircle } from "lucide-react";

interface EarringsCalculatorProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const earringOptions = [
  { id: "garantia", label: "Brinco Garantia (Aço Cirúrgico)", price: 6000, description: "Material antialérgico de alta qualidade" },
  { id: "prata", label: "Brinco de Prata", price: 10000, description: "Prata 925 - Elegante e durável" },
];

export const EarringsCalculator = ({ open, onOpenChange }: EarringsCalculatorProps) => {
  const [selectedType, setSelectedType] = useState<string>("");

  const selectedOption = earringOptions.find(opt => opt.id === selectedType);
  const totalPrice = selectedOption ? selectedOption.price : 0;

  const handleWhatsApp = () => {
    const message = selectedOption
      ? `Olá! Gostaria de aplicar brincos:\n\n💎 *Tipo:* ${selectedOption.label}\n💰 *Preço:* ${totalPrice.toLocaleString('pt-AO')} Kz\n\nGostaria de agendar um horário.`
      : "Olá! Gostaria de saber mais sobre aplicação de brincos.";
    
    const whatsappUrl = `https://wa.me/244922840101?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] bg-background border-border">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Calculadora de Preço - Brincos</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Escolha o tipo de brinco para aplicação
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <RadioGroup value={selectedType} onValueChange={setSelectedType}>
            <div className="space-y-3">
              {earringOptions.map((option) => (
                <div
                  key={option.id}
                  className="flex items-start space-x-3 p-4 rounded-lg border border-border hover:border-primary/50 transition-smooth cursor-pointer"
                  onClick={() => setSelectedType(option.id)}
                >
                  <RadioGroupItem value={option.id} id={option.id} className="mt-1" />
                  <div className="flex-1">
                    <Label
                      htmlFor={option.id}
                      className="text-base font-medium cursor-pointer"
                    >
                      {option.label}
                    </Label>
                    <p className="text-sm text-muted-foreground mt-1">
                      {option.description}
                    </p>
                    <p className="text-sm font-semibold text-foreground mt-1">
                      {option.price.toLocaleString('pt-AO')} Kz
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </RadioGroup>

          {selectedOption && (
            <div className="mt-6 p-4 bg-muted rounded-lg animate-fade-in">
              <div className="flex justify-between items-center mb-3">
                <span className="font-semibold text-lg">Preço Total:</span>
                <span className="text-2xl font-bold text-primary">
                  {totalPrice.toLocaleString('pt-AO')} Kz
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                * Inclui aplicação profissional e materiais esterilizados. 
                Garantia de higiene e segurança.
              </p>
            </div>
          )}

          <Button
            onClick={handleWhatsApp}
            className="w-full gap-2"
            size="lg"
            disabled={!selectedType}
          >
            <MessageCircle className="w-5 h-5" />
            Agendar no WhatsApp
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
