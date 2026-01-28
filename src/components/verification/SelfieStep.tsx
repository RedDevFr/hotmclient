import { useState, useRef } from "react";
import { Camera, Upload, Check, RotateCcw, User, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SelfieStepProps {
  selfie: File | null;
  onUpdate: (file: File | null) => void;
  onSubmit: () => void;
  onBack: () => void;
}

export const SelfieStep = ({ selfie, onUpdate, onSubmit, onBack }: SelfieStepProps) => {
  const [error, setError] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      onUpdate(file);
      setPreviewUrl(URL.createObjectURL(file));
      setError("");
    }
  };

  const handleRetake = () => {
    onUpdate(null);
    setPreviewUrl(null);
    inputRef.current?.click();
  };

  const validateAndSubmit = () => {
    if (!selfie) {
      setError("Veuillez prendre un selfie");
      return;
    }
    onSubmit();
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-accent/30 rounded-xl p-4 border border-accent/50">
        <div className="flex items-start gap-3">
          <Camera className="w-5 h-5 text-primary mt-0.5" />
          <div>
            <p className="font-medium text-foreground">Vérification par selfie</p>
            <p className="text-sm text-muted-foreground mt-1">
              Prenez un selfie en tenant votre pièce d'identité à côté de votre visage.
              Assurez-vous que votre visage et la pièce sont clairement visibles.
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-center">
        <div className="relative w-full max-w-md aspect-[3/4]">
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            capture="user"
            onChange={handleFileSelect}
            className="hidden"
          />

          {previewUrl ? (
            <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-card animate-scale-in">
              <img
                src={previewUrl}
                alt="Selfie preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={handleRetake}
                  className="flex-1 bg-background/80 backdrop-blur-sm hover:bg-background"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reprendre
                </Button>
                <div className="flex items-center justify-center w-12 h-10 rounded-lg bg-success">
                  <Check className="w-5 h-5 text-success-foreground" />
                </div>
              </div>
            </div>
          ) : (
            <div
              onClick={() => inputRef.current?.click()}
              className={cn(
                "w-full h-full rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-4 cursor-pointer transition-all duration-300 hover:border-primary hover:bg-primary/5",
                error ? "border-destructive bg-destructive/5" : "border-border"
              )}
            >
              <div className={cn(
                "w-32 h-32 rounded-full flex items-center justify-center",
                error ? "bg-destructive/10" : "bg-primary/10"
              )}>
                <div className="relative">
                  <User className={cn(
                    "w-16 h-16",
                    error ? "text-destructive" : "text-primary"
                  )} />
                  <div className={cn(
                    "absolute -bottom-1 -right-1 w-10 h-10 rounded-full flex items-center justify-center",
                    error ? "bg-destructive" : "bg-primary"
                  )}>
                    {error ? (
                      <AlertCircle className="w-5 h-5 text-primary-foreground" />
                    ) : (
                      <Camera className="w-5 h-5 text-primary-foreground" />
                    )}
                  </div>
                </div>
              </div>
              <div className="text-center">
                <p className={cn(
                  "font-medium",
                  error ? "text-destructive" : "text-foreground"
                )}>
                  {error || "Prendre un selfie"}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Avec votre pièce d'identité
                </p>
              </div>
              <Button type="button" className="bg-gradient-primary hover:opacity-90">
                <Upload className="w-4 h-4 mr-2" />
                Choisir une photo
              </Button>
            </div>
          )}
        </div>
      </div>

      <div className="bg-muted rounded-xl p-4">
        <p className="text-sm font-medium text-foreground mb-2">Conseils pour une bonne photo :</p>
        <ul className="text-sm text-muted-foreground space-y-1">
          <li>• Trouvez un endroit bien éclairé</li>
          <li>• Gardez un visage neutre et regardez la caméra</li>
          <li>• Tenez votre pièce d'identité près de votre visage</li>
          <li>• Assurez-vous que les informations sont lisibles</li>
        </ul>
      </div>

      <div className="flex gap-4">
        <Button type="button" variant="outline" onClick={onBack} className="flex-1">
          Retour
        </Button>
        <Button 
          type="button" 
          onClick={validateAndSubmit}
          className="flex-1 bg-gradient-primary hover:opacity-90 transition-opacity"
        >
          Soumettre la vérification
        </Button>
      </div>
    </div>
  );
};
