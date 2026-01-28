import { XCircle, AlertTriangle, RefreshCcw, Phone, Mail, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface RejectionStepProps {
  operatorName: string;
  onRetry: () => void;
  onReset: () => void;
}

export const RejectionStep = ({ operatorName, onRetry, onReset }: RejectionStepProps) => {
  const referenceNumber = `REF-${Date.now().toString(36).toUpperCase()}`;

  const possibleReasons = [
    "Les documents fournis sont illisibles ou de mauvaise qualité",
    "Les informations ne correspondent pas aux documents",
    "La photo selfie ne permet pas l'identification",
    "La carte bancaire n'a pas pu être vérifiée",
  ];

  return (
    <div className="text-center space-y-8 py-8 animate-fade-in">
      {/* Rejection Icon */}
      <div className="relative inline-flex">
        <div className="w-24 h-24 rounded-full bg-destructive/10 flex items-center justify-center animate-scale-in">
          <XCircle className="w-14 h-14 text-destructive" />
        </div>
        <div className="absolute -bottom-1 -right-1 w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center shadow-lg">
          <AlertTriangle className="w-5 h-5 text-white" />
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="text-2xl font-bold text-foreground">Vérification non aboutie</h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          Nous n'avons pas pu valider votre demande pour{" "}
          <span className="font-semibold text-foreground">{operatorName}</span>. 
          Veuillez vérifier les informations ci-dessous.
        </p>
      </div>

      {/* Possible Reasons */}
      <div className="bg-destructive/5 border border-destructive/20 rounded-2xl p-6 max-w-md mx-auto text-left">
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle className="w-5 h-5 text-destructive" />
          <p className="font-medium text-foreground">Raisons possibles :</p>
        </div>
        <ul className="space-y-3">
          {possibleReasons.map((reason, index) => (
            <li key={index} className="flex items-start gap-3 text-sm text-muted-foreground">
              <div className="w-5 h-5 rounded-full bg-destructive/10 flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-xs font-medium text-destructive">{index + 1}</span>
              </div>
              <span>{reason}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Reference */}
      <div className="bg-muted rounded-xl p-4 max-w-md mx-auto">
        <p className="text-sm text-foreground">
          <span className="font-medium">Référence du dossier : </span>
          <span className="font-mono text-primary">{referenceNumber}</span>
        </p>
      </div>

      {/* Help Section */}
      <div className="bg-accent/30 rounded-xl p-4 border border-accent/50 max-w-md mx-auto">
        <div className="flex items-start gap-3 text-left">
          <HelpCircle className="w-5 h-5 text-primary mt-0.5" />
          <div>
            <p className="font-medium text-foreground mb-2">Besoin d'aide ?</p>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>01 23 45 67 89</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>support@verification-france.fr</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
        <Button 
          variant="outline" 
          onClick={onReset}
          className="gap-2"
        >
          Changer d'opérateur
        </Button>
        <Button 
          onClick={onRetry}
          className="bg-gradient-primary hover:opacity-90 transition-opacity gap-2"
        >
          <RefreshCcw className="w-4 h-4" />
          Réessayer la vérification
        </Button>
      </div>
    </div>
  );
};
