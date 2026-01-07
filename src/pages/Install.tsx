import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Smartphone, Check } from "lucide-react";
import { toast } from "sonner";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const Install = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Check if already installed
    if (window.matchMedia("(display-mode: standalone)").matches) {
      setIsInstalled(true);
    }

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", handler);

    return () => {
      window.removeEventListener("beforeinstallprompt", handler);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) {
      toast.error("Instalação não disponível neste momento");
      return;
    }

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === "accepted") {
      toast.success("App instalado com sucesso!");
      setIsInstalled(true);
    }

    setDeferredPrompt(null);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="max-w-md w-full card-shadow border-subtle">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <Smartphone className="h-6 w-6" />
            Instalar App
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {isInstalled ? (
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                <Check className="h-8 w-8 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">App já instalado!</h3>
                <p className="text-muted-foreground">
                  O LAMBE INK está instalado no seu dispositivo.
                </p>
              </div>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                <h3 className="font-semibold">Como instalar:</h3>
                <ol className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex gap-2">
                    <span className="font-semibold">1.</span>
                    <span>
                      <strong>iPhone:</strong> Toque em "Partilhar" → "Adicionar ao Ecrã Principal"
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="font-semibold">2.</span>
                    <span>
                      <strong>Android:</strong> Toque no menu do navegador → "Adicionar ao ecrã principal"
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="font-semibold">3.</span>
                    <span>
                      Ou clique no botão abaixo se disponível
                    </span>
                  </li>
                </ol>
              </div>

              {deferredPrompt && (
                <Button onClick={handleInstall} size="lg" className="w-full">
                  <Download className="h-5 w-5" />
                  Instalar Agora
                </Button>
              )}

              <div className="pt-4 border-t border-border">
                <h4 className="font-semibold mb-2 text-sm">Vantagens do App:</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-primary" />
                    Acesso rápido no ecrã inicial
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-primary" />
                    Funciona offline
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-primary" />
                    Experiência completa sem navegador
                  </li>
                </ul>
              </div>
            </>
          )}

          <Button
            variant="outline"
            onClick={() => (window.location.href = "/")}
            className="w-full"
          >
            Voltar ao Site
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default Install;
