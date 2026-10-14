import { Input } from "@/src/components/ui/Input";

interface BarberShopProps {
  formData: {
    barberShopName: string;
    road: string;
    number: string;
    district: string;
    city: string;
  };
  errors: Record<string, string[]>;
  onChange: (field: string, value: string) => void;
}

export default function StepBarberShop({
  formData,
  errors,
  onChange,
}: BarberShopProps) {
  return (
    <>
      <Input
        label="NOME DA BARBEARIA"
        placeholder="Nome da barbearia"
        type="text"
        value={formData.barberShopName}
        onChange={(e) => onChange("barberShopName", e.target.value)}
        error={errors.barberShopName}
      />
      <Input
        label="RUA"
        placeholder="Rua da barbearia"
        type="text"
        value={formData.road}
        onChange={(e) => onChange("road", e.target.value)}
        error={errors.road}
      />
      <Input
        label="NÚMERO"
        placeholder="Número da barbearia"
        type="text"
        inputMode="numeric"
        value={formData.number}
        onChange={(e) => onChange("number", e.target.value)}
        error={errors.number}
      />
      <Input
        label="BAIRRO"
        placeholder="Bairro da barbearia"
        type="text"
        value={formData.district}
        onChange={(e) => onChange("district", e.target.value)}
        error={errors.district}
      />
      <Input
        label="CIDADE"
        placeholder="Cidade da barbearia"
        type="text"
        value={formData.city}
        onChange={(e) => onChange("city", e.target.value)}
        error={errors.city}
      />
    </>
  );
}
