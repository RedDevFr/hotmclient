import { useState } from "react";
import { CreditCard, Lock, AlertCircle, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface BankData {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardHolder: string;
}

interface BankVerificationStepProps {
  data: BankData;
  onUpdate: (data: BankData) => void;
  onNext: () => void;
  onBack: () => void;
}

export const BankVerificationStep = ({ data, onUpdate, onNext, onBack }: BankVerificationStepProps) => {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isProcessing, setIsProcessing] = useState(false);

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\D/g, "");
    const groups = cleaned.match(/.{1,4}/g);
    return groups ? groups.join(" ").substring(0, 19) : "";
  };

  const formatExpiryDate = (value: string) => {
    const cleaned = value.replace(/\D/g, "");
    if (cleaned.length >= 2) {
      return cleaned.substring(0, 2) + "/" + cleaned.substring(2, 4);
    }
    return cleaned;
  };

  const handleChange = (field: keyof BankData, value: string) => {
    let formattedValue = value;
    
    if (field === "cardNumber") {
      formattedValue = formatCardNumber(value);
    } else if (field === "expiryDate") {
      formattedValue = formatExpiryDate(value);
    } else if (field === "cvv") {
      formattedValue = value.replace(/\D/g, "").substring(0, 4);
    }

    onUpdate({ ...data, [field]: formattedValue });
    if (errors[field]) {
      setErrors({ ...errors, [field]: "" });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!data.cardHolder.trim()) {
      newErrors.cardHolder = "Nom du titulaire requis";
    }
    
    const cardDigits = data.cardNumber.replace(/\s/g, "");
    if (cardDigits.length < 16) {
      newErrors.cardNumber = "Numéro de carte invalide";
    }
    
    if (!/^\d{2}\/\d{2}$/.test(data.expiryDate)) {
      newErrors.expiryDate = "Date d'expiration invalide";
    }
    
    if (data.cvv.length < 3) {
      newErrors.cvv = "CVV invalide";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    
    setIsProcessing(true);
    // Simulate verification delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsProcessing(false);
    onNext();
  };

  const getCardType = () => {
    const number = data.cardNumber.replace(/\s/g, "");
    if (number.startsWith("4")) return "Visa";
    if (/^5[1-5]/.test(number)) return "Mastercard";
    if (number.startsWith("34") || number.startsWith("37")) return "Amex";
    return null;
  };

  const cardType = getCardType();

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-accent/30 rounded-xl p-4 border border-accent/50">
        <div className="flex items-start gap-3">
          <Lock className="w-5 h-5 text-primary mt-0.5" />
          <div>
            <p className="font-medium text-foreground">Vérification sécurisée</p>
            <p className="text-sm text-muted-foreground mt-1">
              Une micro-transaction de 0,01€ sera effectuée pour vérifier votre carte. 
              Elle sera immédiatement remboursée.
            </p>
          </div>
        </div>
      </div>

      {/* Card Preview */}
      <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 text-white shadow-xl overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -mr-20 -mt-20" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full -ml-16 -mb-16" />
        
        <div className="relative">
          <div className="flex justify-between items-start mb-8">
            <CreditCard className="w-10 h-10 text-white/80" />
            {cardType && (
              <span className="text-lg font-bold text-white/90">{cardType}</span>
            )}
          </div>
          
          <div className="mb-6">
            <p className="text-xl tracking-widest font-mono">
              {data.cardNumber || "•••• •••• •••• ••••"}
            </p>
          </div>
          
          <div className="flex justify-between items-end">
            <div>
              <p className="text-xs text-white/60 uppercase">Titulaire</p>
              <p className="font-medium">{data.cardHolder || "VOTRE NOM"}</p>
            </div>
            <div>
              <p className="text-xs text-white/60 uppercase">Expire</p>
              <p className="font-medium">{data.expiryDate || "MM/AA"}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Form Fields */}
      <div className="space-y-4">
        <div>
          <Label htmlFor="cardHolder" className="text-foreground">
            Nom du titulaire
          </Label>
          <Input
            id="cardHolder"
            value={data.cardHolder}
            onChange={(e) => handleChange("cardHolder", e.target.value.toUpperCase())}
            placeholder="NOM PRÉNOM"
            className={cn(
              "mt-1.5 uppercase",
              errors.cardHolder && "border-destructive focus-visible:ring-destructive"
            )}
          />
          {errors.cardHolder && (
            <p className="text-sm text-destructive mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.cardHolder}
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="cardNumber" className="text-foreground">
            Numéro de carte
          </Label>
          <div className="relative">
            <Input
              id="cardNumber"
              value={data.cardNumber}
              onChange={(e) => handleChange("cardNumber", e.target.value)}
              placeholder="1234 5678 9012 3456"
              className={cn(
                "mt-1.5 pr-12",
                errors.cardNumber && "border-destructive focus-visible:ring-destructive"
              )}
            />
            <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground mt-0.5" />
          </div>
          {errors.cardNumber && (
            <p className="text-sm text-destructive mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.cardNumber}
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="expiryDate" className="text-foreground">
              Date d'expiration
            </Label>
            <Input
              id="expiryDate"
              value={data.expiryDate}
              onChange={(e) => handleChange("expiryDate", e.target.value)}
              placeholder="MM/AA"
              className={cn(
                "mt-1.5",
                errors.expiryDate && "border-destructive focus-visible:ring-destructive"
              )}
            />
            {errors.expiryDate && (
              <p className="text-sm text-destructive mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.expiryDate}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="cvv" className="text-foreground">
              CVV
            </Label>
            <Input
              id="cvv"
              type="password"
              value={data.cvv}
              onChange={(e) => handleChange("cvv", e.target.value)}
              placeholder="•••"
              maxLength={4}
              className={cn(
                "mt-1.5",
                errors.cvv && "border-destructive focus-visible:ring-destructive"
              )}
            />
            {errors.cvv && (
              <p className="text-sm text-destructive mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.cvv}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="bg-muted rounded-xl p-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Check className="w-4 h-4 text-success" />
          <span>Vos données bancaires sont chiffrées et sécurisées</span>
        </div>
      </div>

      <div className="flex gap-4">
        <Button type="button" variant="outline" onClick={onBack} className="flex-1">
          Retour
        </Button>
        <Button 
          type="button" 
          onClick={handleSubmit}
          disabled={isProcessing}
          className="flex-1 bg-gradient-primary hover:opacity-90 transition-opacity"
        >
          {isProcessing ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
              Vérification...
            </>
          ) : (
            "Vérifier la carte"
          )}
        </Button>
      </div>
    </div>
  );
};
