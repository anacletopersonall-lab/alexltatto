import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Phone, Calendar } from "lucide-react";

const bookingSchema = z.object({
  name: z.string().min(3, "Nome deve ter pelo menos 3 caracteres").max(100),
  whatsapp: z.string().min(9, "WhatsApp inválido").max(20),
  services: z.array(z.string()).min(1, "Selecione pelo menos um serviço"),
  tattooSize: z.string().optional(),
  earringType: z.string().optional(),
  customDescription: z.string().optional(),
  date: z.string().min(1, "Selecione uma data"),
  time: z.string().min(1, "Selecione um horário"),
  observations: z.string().max(500).optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

const servicesList = [
  { id: "tattoo_small", label: "Tatuagem Pequena", price: "20.000 Akz" },
  { id: "tattoo_medium", label: "Tatuagem Média", price: "30.000 - 35.000 Akz" },
  { id: "tattoo_large", label: "Tatuagem Grande", price: "100.000+ Akz" },
  { id: "coverup", label: "Cover-up (Cobertura)", price: "Sob consulta" },
  { id: "custom_design", label: "Desenho Personalizado", price: "Sob consulta" },
  { id: "retouch", label: "Retoque de Tatuagem", price: "Sob consulta" },
  { id: "cauterization", label: "Cauterização (Verrugas)", price: "30.000 Akz" },
  { id: "laser_removal", label: "Remoção a Laser", price: "25.000 Akz/sessão" },
  { id: "micropigmentation", label: "Micropigmentação", price: "40.000 Akz/sessão" },
  { id: "piercing", label: "Piercing", price: "5.000 - 10.000 Akz" },
  { id: "earrings", label: "Aplicação de Brincos", price: "6.000 - 10.000 Akz" },
  { id: "expanders", label: "Alargadores", price: "25.000 Akz" },
];

const BookingForm = () => {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [showTattooSize, setShowTattooSize] = useState(false);
  const [showEarringType, setShowEarringType] = useState(false);
  const [showCustomDescription, setShowCustomDescription] = useState(false);
  const [showCoverUpNote, setShowCoverUpNote] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      services: [],
    },
  });

  const tattooSize = watch("tattooSize");

  const handleServiceToggle = (serviceId: string) => {
    const updatedServices = selectedServices.includes(serviceId)
      ? selectedServices.filter((id) => id !== serviceId)
      : [...selectedServices, serviceId];

    setSelectedServices(updatedServices);
    setValue("services", updatedServices);

    // Smart logic based on selected services
    const hasTattoo = updatedServices.some((id) =>
      ["tattoo_small", "tattoo_medium", "tattoo_large"].includes(id)
    );
    const hasCustomDesign = updatedServices.includes("custom_design");
    const hasCoverUp = updatedServices.includes("coverup");
    const hasEarrings = updatedServices.includes("earrings");

    setShowTattooSize(hasTattoo);
    setShowCustomDescription(hasCustomDesign);
    setShowCoverUpNote(hasCoverUp);
    setShowEarringType(hasEarrings);
  };

  const onSubmit = (data: BookingFormData) => {
    const selectedServiceNames = servicesList
      .filter((s) => data.services.includes(s.id))
      .map((s) => `${s.label} (${s.price})`)
      .join("\n   • ");

    let message = `*NOVO AGENDAMENTO*\n\n`;
    message += `📝 *Nome:* ${data.name}\n`;
    message += `📱 *WhatsApp:* ${data.whatsapp}\n\n`;
    message += `🎨 *Serviços Solicitados:*\n   • ${selectedServiceNames}\n\n`;

    if (data.tattooSize) {
      message += `📏 *Tamanho da Tatuagem:* ${data.tattooSize}cm\n`;
      const sizeNum = parseInt(data.tattooSize);
      if (sizeNum > 15) {
        message += `   ⚠️ Tamanho grande - pode necessitar múltiplas sessões\n`;
      }
    }

    if (data.earringType) {
      message += `💎 *Tipo de Brinco:* ${data.earringType}\n`;
    }

    if (data.customDescription) {
      message += `✏️ *Descrição do Desenho:* ${data.customDescription}\n`;
    }

    message += `\n📅 *Data:* ${data.date}\n`;
    message += `⏰ *Horário:* ${data.time}\n`;

    if (data.observations) {
      message += `\n📌 *Observações:* ${data.observations}\n`;
    }

    if (showCoverUpNote) {
      message += `\n⚠️ *Cover-up:* Cliente irá enviar foto da tatuagem antiga`;
    }

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/244922840101?text=${encodedMessage}`;

    window.open(whatsappUrl, "_blank");
    toast.success("Agendamento enviado! Aguarde confirmação no WhatsApp.");
  };

  return (
    <section id="booking" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Agende Seu Horário</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Selecione os serviços desejados e preencha o formulário
          </p>
        </div>

        <Card className="max-w-3xl mx-auto card-shadow border-subtle">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Formulário de Agendamento Inteligente
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Name */}
              <div>
                <Label htmlFor="name">Nome Completo *</Label>
                <Input id="name" {...register("name")} placeholder="Seu nome" />
                {errors.name && <p className="text-sm text-destructive mt-1">{errors.name.message}</p>}
              </div>

              {/* WhatsApp */}
              <div>
                <Label htmlFor="whatsapp">WhatsApp *</Label>
                <Input
                  id="whatsapp"
                  {...register("whatsapp")}
                  placeholder="+244 XXX XXX XXX"
                  type="tel"
                />
                {errors.whatsapp && (
                  <p className="text-sm text-destructive mt-1">{errors.whatsapp.message}</p>
                )}
              </div>

              {/* Services Checkboxes */}
              <div>
                <Label className="text-base mb-3 block">Serviços Desejados *</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-muted/50 rounded-lg">
                  {servicesList.map((service) => (
                    <div key={service.id} className="flex items-start space-x-3">
                      <Checkbox
                        id={service.id}
                        checked={selectedServices.includes(service.id)}
                        onCheckedChange={() => handleServiceToggle(service.id)}
                      />
                      <div className="flex-1">
                        <label
                          htmlFor={service.id}
                          className="text-sm font-medium leading-none cursor-pointer"
                        >
                          {service.label}
                        </label>
                        <p className="text-xs text-muted-foreground mt-1">{service.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
                {errors.services && (
                  <p className="text-sm text-destructive mt-2">{errors.services.message}</p>
                )}
              </div>

              {/* Conditional Fields */}
              
              {/* Tattoo Size - Only for tattoo services */}
              {showTattooSize && (
                <div className="animate-fade-in p-4 bg-accent/10 rounded-lg border border-border">
                  <Label htmlFor="tattooSize">Tamanho Aproximado da Tatuagem (cm)</Label>
                  <Input
                    id="tattooSize"
                    {...register("tattooSize")}
                    placeholder="Ex: 10"
                    type="number"
                    min="1"
                    max="100"
                    className="mt-2"
                  />
                  {tattooSize && parseInt(tattooSize) > 15 && (
                    <p className="text-sm text-muted-foreground mt-2">
                      ℹ️ Tatuagens acima de 15cm podem exigir múltiplas sessões. Confirmaremos pelo WhatsApp.
                    </p>
                  )}
                </div>
              )}

              {/* Custom Description - Only for custom designs */}
              {showCustomDescription && (
                <div className="animate-fade-in p-4 bg-accent/10 rounded-lg border border-border">
                  <Label htmlFor="customDescription">Descrição Detalhada do Desenho</Label>
                  <Textarea
                    id="customDescription"
                    {...register("customDescription")}
                    placeholder="Descreva sua ideia em detalhes: estilo, tamanho, localização no corpo, referências..."
                    rows={4}
                    className="mt-2"
                  />
                </div>
              )}

              {/* Cover-up Note */}
              {showCoverUpNote && (
                <div className="animate-fade-in p-4 bg-muted rounded-lg border border-border">
                  <p className="text-sm font-medium mb-2">📸 Cover-up - Informação Importante</p>
                  <p className="text-sm text-muted-foreground">
                    Por favor, envie fotos claras da tatuagem antiga pelo WhatsApp após o agendamento.
                    Isso nos ajudará a planejar melhor o novo design.
                  </p>
                </div>
              )}

              {/* Earring Type - Only for earring application */}
              {showEarringType && (
                <div className="animate-fade-in p-4 bg-accent/10 rounded-lg border border-border">
                  <Label htmlFor="earringType">Tipo de Material</Label>
                  <Select onValueChange={(value) => setValue("earringType", value)}>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Selecione o material" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="garantia">Com Garantia (6.000 Akz)</SelectItem>
                      <SelectItem value="prata">Prata (10.000 Akz)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Date */}
              <div>
                <Label htmlFor="date">Data Preferencial *</Label>
                <Input
                  id="date"
                  {...register("date")}
                  type="date"
                  min={new Date().toISOString().split("T")[0]}
                  className="mt-2"
                />
                {errors.date && <p className="text-sm text-destructive mt-1">{errors.date.message}</p>}
              </div>

              {/* Time */}
              <div>
                <Label htmlFor="time">Horário Preferencial *</Label>
                <Select onValueChange={(value) => setValue("time", value)}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Selecione o horário" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="09:00">09:00</SelectItem>
                    <SelectItem value="10:00">10:00</SelectItem>
                    <SelectItem value="11:00">11:00</SelectItem>
                    <SelectItem value="12:00">12:00</SelectItem>
                    <SelectItem value="14:00">14:00</SelectItem>
                    <SelectItem value="15:00">15:00</SelectItem>
                    <SelectItem value="16:00">16:00</SelectItem>
                    <SelectItem value="17:00">17:00</SelectItem>
                    <SelectItem value="18:00">18:00</SelectItem>
                  </SelectContent>
                </Select>
                {errors.time && <p className="text-sm text-destructive mt-1">{errors.time.message}</p>}
              </div>

              {/* Observations */}
              <div>
                <Label htmlFor="observations">Observações Adicionais (Opcional)</Label>
                <Textarea
                  id="observations"
                  {...register("observations")}
                  placeholder="Alergias, condições de saúde, dúvidas ou informações adicionais..."
                  rows={3}
                  className="mt-2"
                />
              </div>

              {/* Price Estimate */}
              {selectedServices.length > 0 && (
                <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                  <p className="text-sm font-medium mb-2">💰 Estimativa de Preços:</p>
                  <ul className="text-sm space-y-1">
                    {servicesList
                      .filter((s) => selectedServices.includes(s.id))
                      .map((s) => (
                        <li key={s.id} className="flex justify-between">
                          <span>{s.label}</span>
                          <span className="font-medium">{s.price}</span>
                        </li>
                      ))}
                  </ul>
                  <p className="text-xs text-muted-foreground mt-3 italic">
                    * Preços finais podem variar conforme complexidade e tempo de execução
                  </p>
                </div>
              )}

              {/* Submit Button */}
              <Button type="submit" size="lg" className="w-full">
                <Phone className="h-5 w-5" />
                Enviar Agendamento pelo WhatsApp
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default BookingForm;
