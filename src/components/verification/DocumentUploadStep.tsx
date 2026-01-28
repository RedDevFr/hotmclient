import { useState, useRef } from "react";
import { Upload, FileImage, X, Check, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface DocumentUploadData {
  frontId: File | null;
  backId: File | null;
}

interface DocumentUploadStepProps {
  data: DocumentUploadData;
  onUpdate: (data: DocumentUploadData) => void;
  onNext: () => void;
  onBack: () => void;
}

type DocumentSide = "frontId" | "backId";

export const DocumentUploadStep = ({ data, onUpdate, onNext, onBack }: DocumentUploadStepProps) => {
  const [dragOver, setDragOver] = useState<DocumentSide | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const frontInputRef = useRef<HTMLInputElement>(null);
  const backInputRef = useRef<HTMLInputElement>(null);

  const handleDrop = (e: React.DragEvent, side: DocumentSide) => {
    e.preventDefault();
    setDragOver(null);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      onUpdate({ ...data, [side]: file });
      setErrors(prev => ({ ...prev, [side]: "" }));
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>, side: DocumentSide) => {
    const file = e.target.files?.[0];
    if (file) {
      onUpdate({ ...data, [side]: file });
      setErrors(prev => ({ ...prev, [side]: "" }));
    }
  };

  const removeFile = (side: DocumentSide) => {
    onUpdate({ ...data, [side]: null });
  };

  const validateAndContinue = () => {
    const newErrors: Record<string, string> = {};
    if (!data.frontId) newErrors.frontId = "Recto de la pièce requis";
    if (!data.backId) newErrors.backId = "Verso de la pièce requis";
    
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      onNext();
    }
  };

  const renderUploadZone = (side: DocumentSide, label: string, inputRef: React.RefObject<HTMLInputElement>) => {
    const file = data[side];
    const hasError = !!errors[side];
    const isDragOver = dragOver === side;

    return (
      <div className="space-y-2">
        <p className="text-sm font-medium text-foreground">{label}</p>
        <div
          onDrop={(e) => handleDrop(e, side)}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(side);
          }}
          onDragLeave={() => setDragOver(null)}
          onClick={() => !file && inputRef.current?.click()}
          className={cn(
            "relative border-2 border-dashed rounded-xl p-8 transition-all duration-300 cursor-pointer",
            file && "border-success bg-success/5",
            !file && !hasError && "border-border hover:border-primary hover:bg-primary/5",
            hasError && "border-destructive bg-destructive/5",
            isDragOver && "border-primary bg-primary/10 scale-[1.02]"
          )}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={(e) => handleFileSelect(e, side)}
            className="hidden"
          />
          
          {file ? (
            <div className="flex items-center justify-between animate-scale-in">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center">
                  <Check className="w-6 h-6 text-success" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{file.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={(e) => {
                  e.stopPropagation();
                  removeFile(side);
                }}
                className="text-muted-foreground hover:text-destructive"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3 text-center">
              <div className={cn(
                "w-16 h-16 rounded-2xl flex items-center justify-center transition-colors",
                hasError ? "bg-destructive/10" : "bg-primary/10"
              )}>
                {hasError ? (
                  <AlertCircle className="w-8 h-8 text-destructive" />
                ) : (
                  <FileImage className="w-8 h-8 text-primary" />
                )}
              </div>
              <div>
                <p className={cn(
                  "font-medium",
                  hasError ? "text-destructive" : "text-foreground"
                )}>
                  {hasError ? errors[side] : "Glissez-déposez ou cliquez"}
                </p>
                <p className="text-sm text-muted-foreground">
                  PNG, JPG jusqu'à 10MB
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-accent/30 rounded-xl p-4 border border-accent/50">
        <div className="flex items-start gap-3">
          <Upload className="w-5 h-5 text-primary mt-0.5" />
          <div>
            <p className="font-medium text-foreground">Photos de votre pièce d'identité</p>
            <p className="text-sm text-muted-foreground mt-1">
              Prenez des photos claires et lisibles du recto et verso de votre pièce d'identité.
              Assurez-vous que toutes les informations sont visibles.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {renderUploadZone("frontId", "Recto de la pièce d'identité", frontInputRef)}
        {renderUploadZone("backId", "Verso de la pièce d'identité", backInputRef)}
      </div>

      <div className="flex gap-4">
        <Button type="button" variant="outline" onClick={onBack} className="flex-1">
          Retour
        </Button>
        <Button 
          type="button" 
          onClick={validateAndContinue}
          className="flex-1 bg-gradient-primary hover:opacity-90 transition-opacity"
        >
          Continuer
        </Button>
      </div>
    </div>
  );
};
