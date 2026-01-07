import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { MessageCircle } from "lucide-react";

interface TattooCalculatorProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const sizeOptions = [
  { id: "finger", label: "Tamanho de 1 dedo", price: 20000, size: "~2-3cm" },
  { id: "three-fingers", label: "Tamanho de 3 dedos", price: 35000, size: "~5-8cm" },
  { id: "palm", label: "Tamanho da palma da mão", price: 30000, size: "~8-12cm" },
  { id: "full-hand", label: "Tamanho da mão inteira", price: 100000, size: "~15-20cm" },
];

export const TattooCalculator = ({ open, onOpenChange }: TattooCalculatorProps) => {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  const selectedOption = sizeOptions.find(opt => opt.id === selectedSize);
  const totalPrice = selectedOption ? selectedOption.price : 0;

  const handleWhatsApp = () => {
    const message = selectedOption
      ? `Olá! Gostaria de fazer uma tatuagem:\n\n📏 *Tamanho:* ${selectedOption.label} (${selectedOption.size})\n💰 *Preço Base:* ${totalPrice.toLocaleString('pt-AO')} Akz\n\nGostaria de agendar uma consulta para discutir os detalhes.`
      : "Olá! Gostaria de saber mais sobre os preços de tatuagens.";
    
    const whatsappUrl = `https://wa.me/244922840101?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] bg-background border-border">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Calculadora de Preço - Tatuagem</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Selecione o tamanho aproximado da sua tatuagem para ver o preço base
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <p className="text-sm text-muted-foreground">
            Use a sua mão como referência de medida:
          </p>

          <div className="space-y-3">
            {sizeOptions.map((option) => (
              <div
                key={option.id}
                className="flex items-start space-x-3 p-4 rounded-lg border border-border hover:border-primary/50 transition-smooth cursor-pointer"
                onClick={() => setSelectedSize(option.id)}
              >
                <Checkbox
                  id={option.id}
                  checked={selectedSize === option.id}
                  onCheckedChange={(checked) => {
                    setSelectedSize(checked ? option.id : null);
                  }}
                  className="mt-1"
                />
                <div className="flex-1">
                  <Label
                    htmlFor={option.id}
                    className="text-base font-medium cursor-pointer"
                  >
                    {option.label}
                  </Label>
                  <p className="text-sm text-muted-foreground mt-1">
                    Tamanho: {option.size}
                  </p>
                  <p className="text-sm font-semibold text-foreground mt-1">
                    {option.price.toLocaleString('pt-AO')} Akz
                  </p>
                </div>
              </div>
            ))}
          </div>

          {selectedOption && (
            <div className="mt-6 p-4 bg-muted rounded-lg animate-fade-in">
              <div className="flex justify-between items-center mb-3">
                <span className="font-semibold text-lg">Preço Estimado:</span>
                <span className="text-2xl font-bold text-primary">
                  {totalPrice.toLocaleString('pt-AO')} Akz
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                * O preço final pode variar dependendo da complexidade do desenho, 
                detalhes e tempo de execução. Entre em contato para um orçamento personalizado.
              </p>
            </div>
          )}

          <Button
            onClick={handleWhatsApp}
            className="w-full gap-2"
            size="lg"
          >
            <MessageCircle className="w-5 h-5" />
            Agendar no WhatsApp
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
