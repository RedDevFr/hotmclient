import { useState } from "react";
import { OperatorSelect, Operator } from "@/components/verification/OperatorSelect";

const Index = () => {
  const [selectedOperator, setSelectedOperator] = useState<Operator | null>(null);

  const handleOperatorSelect = (operator: Operator) => {
    setSelectedOperator(operator);
    console.log("Opérateur sélectionné:", operator);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <OperatorSelect
          selectedOperator={selectedOperator}
          onSelect={handleOperatorSelect}
          onNext={() => {
            if (selectedOperator) {
              console.log("Continuer avec:", selectedOperator.name);
              // Ajouter ici la logique pour continuer
            }
          }}
        />
      </div>
    </div>
  );
};

export default Index;
