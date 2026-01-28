import { useEffect, useState } from "react";
import { Clock, FileCheck, Shield, CheckCircle } from "lucide-react";

interface PendingValidationStepProps {
  operatorName: string;
  onValidated: () => void;
  onRejected: () => void;
}

export const PendingValidationStep = ({ operatorName, onValidated, onRejected }: PendingValidationStepProps) => {
  const [progress, setProgress] = useState(0);
  const [currentCheck, setCurrentCheck] = useState(0);

  const checks = [
    { id: 1, label: "Vérification des documents", icon: FileCheck },
    { id: 2, label: "Validation de l'identité", icon: Shield },
    { id: 3, label: "Confirmation bancaire", icon: CheckCircle },
  ];

  useEffect(() => {
    // Simulate verification progress
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 100);

    // Simulate check steps
    const checkInterval = setInterval(() => {
      setCurrentCheck(prev => {
        if (prev >= checks.length - 1) {
          clearInterval(checkInterval);
          return prev;
        }
        return prev + 1;
      });
    }, 1800);

    // Auto-validate after simulation (for demo purposes)
    // In real implementation, this would be triggered by backend
    const timeout = setTimeout(() => {
      // Randomly decide validation or rejection for demo
      const isValid = Math.random() > 0.2; // 80% success rate for demo
      if (isValid) {
        onValidated();
      } else {
        onRejected();
      }
    }, 6000);

    return () => {
      clearInterval(progressInterval);
      clearInterval(checkInterval);
      clearTimeout(timeout);
    };
  }, [onValidated, onRejected]);

  return (
    <div className="text-center space-y-8 py-8 animate-fade-in">
      {/* Animated Clock */}
      <div className="relative inline-flex">
        <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center">
          <Clock className="w-12 h-12 text-primary animate-pulse" />
        </div>
        <div className="absolute inset-0 rounded-full border-4 border-primary/20">
          <div 
            className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin"
            style={{ animationDuration: "2s" }}
          />
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="text-2xl font-bold text-foreground">Vérification en cours</h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          Nous vérifions vos informations pour <span className="font-semibold text-foreground">{operatorName}</span>. 
          Veuillez patienter quelques instants.
        </p>
      </div>

      {/* Progress Bar */}
      <div className="max-w-md mx-auto">
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-primary transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-sm text-muted-foreground mt-2">{progress}% complété</p>
      </div>

      {/* Check Steps */}
      <div className="max-w-sm mx-auto space-y-4">
        {checks.map((check, index) => {
          const Icon = check.icon;
          const isActive = index === currentCheck;
          const isComplete = index < currentCheck;
          
          return (
            <div
              key={check.id}
              className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-500 ${
                isComplete 
                  ? "bg-success/10 border border-success/30" 
                  : isActive 
                    ? "bg-primary/10 border border-primary/30" 
                    : "bg-muted/50 border border-transparent"
              }`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                isComplete 
                  ? "bg-success text-success-foreground" 
                  : isActive 
                    ? "bg-primary text-primary-foreground animate-pulse" 
                    : "bg-muted text-muted-foreground"
              }`}>
                {isComplete ? (
                  <CheckCircle className="w-5 h-5" />
                ) : (
                  <Icon className="w-5 h-5" />
                )}
              </div>
              <span className={`font-medium transition-colors duration-300 ${
                isComplete 
                  ? "text-success" 
                  : isActive 
                    ? "text-foreground" 
                    : "text-muted-foreground"
              }`}>
                {check.label}
              </span>
              {isActive && (
                <div className="ml-auto">
                  <div className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="bg-accent/30 rounded-xl p-4 border border-accent/50 max-w-md mx-auto">
        <p className="text-sm text-foreground">
          <span className="font-medium">💡 Conseil : </span>
          Ne fermez pas cette page pendant la vérification.
        </p>
      </div>
    </div>
  );
};
