import { CheckCircle, PartyPopper, Mail, ArrowRight, RotateCcw, Smartphone, Calendar, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ConfirmationStepProps {
  email: string;
  operatorName: string;
  onReset: () => void;
}

export const ConfirmationStep = ({ email, operatorName, onReset }: ConfirmationStepProps) => {
  const referenceNumber = `VRF-${Date.now().toString(36).toUpperCase()}`;
  const activationDate = new Date();
  activationDate.setDate(activationDate.getDate() + 2);

  return (
    <div className="text-center space-y-8 py-8 animate-fade-in">
      {/* Success Animation */}
      <div className="relative inline-flex">
        <div className="w-28 h-28 rounded-full bg-success/10 flex items-center justify-center animate-scale-in">
          <CheckCircle className="w-16 h-16 text-success" />
        </div>
        <div className="absolute -top-2 -right-2 animate-bounce">
          <PartyPopper className="w-8 h-8 text-primary" />
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="text-2xl font-bold text-foreground">Vérification réussie !</h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          Félicitations ! Votre identité a été vérifiée avec succès pour{" "}
          <span className="font-semibold text-foreground">{operatorName}</span>. 
          Votre ligne sera activée prochainement.
        </p>
      </div>

      {/* Details Card */}
      <div className="bg-gradient-card border border-border rounded-2xl p-6 max-w-md mx-auto shadow-soft">
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5 text-success" />
            </div>
            <div>
              <p className="font-medium text-foreground">Statut</p>
              <p className="text-sm text-success font-semibold">Vérifié et approuvé</p>
            </div>
          </div>

          <div className="h-px bg-border" />

          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <Smartphone className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-medium text-foreground">Opérateur</p>
              <p className="text-sm text-muted-foreground">{operatorName}</p>
            </div>
          </div>

          <div className="h-px bg-border" />

          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-medium text-foreground">Activation prévue</p>
              <p className="text-sm text-muted-foreground">
                {activationDate.toLocaleDateString("fr-FR", { 
                  weekday: "long", 
                  day: "numeric", 
                  month: "long" 
                })}
              </p>
            </div>
          </div>
          
          <div className="h-px bg-border" />
          
          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-medium text-foreground">Email de confirmation</p>
              <p className="text-sm text-muted-foreground">{email || "Votre email"}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Reference Number */}
      <div className="bg-success/10 rounded-xl p-4 border border-success/30 max-w-md mx-auto">
        <p className="text-sm text-foreground">
          <span className="font-medium">Numéro de référence : </span>
          <span className="font-mono text-success font-bold">{referenceNumber}</span>
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          Conservez ce numéro pour toute correspondance
        </p>
      </div>

      {/* Next Steps */}
      <div className="bg-muted rounded-xl p-4 max-w-md mx-auto text-left">
        <p className="text-sm font-medium text-foreground mb-2">Prochaines étapes :</p>
        <ul className="text-sm text-muted-foreground space-y-2">
          <li className="flex items-start gap-2">
            <CheckCircle className="w-4 h-4 text-success mt-0.5 shrink-0" />
            <span>Un email de confirmation vous sera envoyé</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="w-4 h-4 text-success mt-0.5 shrink-0" />
            <span>Votre carte SIM sera activée sous 48h</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="w-4 h-4 text-success mt-0.5 shrink-0" />
            <span>Vous recevrez un SMS de bienvenue</span>
          </li>
        </ul>
      </div>

      <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
        <Button 
          variant="outline" 
          onClick={onReset}
          className="gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          Nouvelle vérification
        </Button>
        <Button className="bg-gradient-primary hover:opacity-90 transition-opacity gap-2">
          Retour à l'accueil
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};
