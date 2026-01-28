import { useState } from "react";
import { User, Phone, Mail, MapPin, Calendar } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface PersonalInfoData {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  birthDate: string;
  address: string;
  city: string;
  idType: string;
  idNumber: string;
}

interface PersonalInfoStepProps {
  data: PersonalInfoData;
  onUpdate: (data: PersonalInfoData) => void;
  onNext: () => void;
}

export const PersonalInfoStep = ({ data, onUpdate, onNext }: PersonalInfoStepProps) => {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!data.firstName.trim()) newErrors.firstName = "Prénom requis";
    if (!data.lastName.trim()) newErrors.lastName = "Nom requis";
    if (!data.phone.trim()) newErrors.phone = "Téléphone requis";
    if (!data.email.trim()) newErrors.email = "Email requis";
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      newErrors.email = "Email invalide";
    }
    if (!data.birthDate) newErrors.birthDate = "Date de naissance requise";
    if (!data.idType) newErrors.idType = "Type de pièce requis";
    if (!data.idNumber.trim()) newErrors.idNumber = "Numéro de pièce requis";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onNext();
    }
  };

  const handleChange = (field: keyof PersonalInfoData, value: string) => {
    onUpdate({ ...data, [field]: value });
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="firstName" className="flex items-center gap-2">
            <User className="w-4 h-4 text-primary" />
            Prénom
          </Label>
          <Input
            id="firstName"
            value={data.firstName}
            onChange={(e) => handleChange("firstName", e.target.value)}
            placeholder="Entrez votre prénom"
            className={errors.firstName ? "border-destructive" : ""}
          />
          {errors.firstName && <p className="text-sm text-destructive">{errors.firstName}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="lastName" className="flex items-center gap-2">
            <User className="w-4 h-4 text-primary" />
            Nom
          </Label>
          <Input
            id="lastName"
            value={data.lastName}
            onChange={(e) => handleChange("lastName", e.target.value)}
            placeholder="Entrez votre nom"
            className={errors.lastName ? "border-destructive" : ""}
          />
          {errors.lastName && <p className="text-sm text-destructive">{errors.lastName}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="phone" className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-primary" />
            Téléphone
          </Label>
          <Input
            id="phone"
            type="tel"
            value={data.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            placeholder="+225 XX XX XX XX"
            className={errors.phone ? "border-destructive" : ""}
          />
          {errors.phone && <p className="text-sm text-destructive">{errors.phone}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-primary" />
            Email
          </Label>
          <Input
            id="email"
            type="email"
            value={data.email}
            onChange={(e) => handleChange("email", e.target.value)}
            placeholder="votre@email.com"
            className={errors.email ? "border-destructive" : ""}
          />
          {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="birthDate" className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" />
            Date de naissance
          </Label>
          <Input
            id="birthDate"
            type="date"
            value={data.birthDate}
            onChange={(e) => handleChange("birthDate", e.target.value)}
            className={errors.birthDate ? "border-destructive" : ""}
          />
          {errors.birthDate && <p className="text-sm text-destructive">{errors.birthDate}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="city" className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            Ville
          </Label>
          <Input
            id="city"
            value={data.city}
            onChange={(e) => handleChange("city", e.target.value)}
            placeholder="Votre ville"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="address" className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-primary" />
          Adresse
        </Label>
        <Input
          id="address"
          value={data.address}
          onChange={(e) => handleChange("address", e.target.value)}
          placeholder="Votre adresse complète"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="idType">Type de pièce d'identité</Label>
          <Select value={data.idType} onValueChange={(value) => handleChange("idType", value)}>
            <SelectTrigger className={errors.idType ? "border-destructive" : ""}>
              <SelectValue placeholder="Sélectionnez" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="cni">Carte Nationale d'Identité</SelectItem>
              <SelectItem value="passport">Passeport</SelectItem>
              <SelectItem value="residence">Carte de Résident</SelectItem>
              <SelectItem value="driver">Permis de Conduire</SelectItem>
            </SelectContent>
          </Select>
          {errors.idType && <p className="text-sm text-destructive">{errors.idType}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="idNumber">Numéro de pièce</Label>
          <Input
            id="idNumber"
            value={data.idNumber}
            onChange={(e) => handleChange("idNumber", e.target.value)}
            placeholder="Numéro de votre pièce"
            className={errors.idNumber ? "border-destructive" : ""}
          />
          {errors.idNumber && <p className="text-sm text-destructive">{errors.idNumber}</p>}
        </div>
      </div>

      <Button type="submit" className="w-full bg-gradient-primary hover:opacity-90 transition-opacity">
        Continuer
      </Button>
    </form>
  );
};
