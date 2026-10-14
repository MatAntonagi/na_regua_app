import { Input } from "@/src/components/ui/Input";
import { IconEye, IconEyeOff } from "@tabler/icons-react";
import { formatPhone } from "@/src/lib/format";

interface ContactProps {
  formData: {
    name: string;
    phone: string;
    email: string;
    password: string;
    confirmPassword: string;
  };
  errors: Record<string, string[]>;
  onChange: (field: string, value: string) => void;
  showPassword: boolean;
  showConfirmPassword: boolean;
  toggleShowPassword?: () => void;
  toggleShowConfirmPassword?: () => void;
}

export default function StepContact({
  formData,
  errors,
  onChange,
  showPassword,
  showConfirmPassword,
  toggleShowPassword,
  toggleShowConfirmPassword,
}: ContactProps) {
  return (
    <>
      <Input
        label="nome"
        placeholder="Nome do responsável"
        type="text"
        value={formData.name}
        onChange={(e) => onChange("name", e.target.value)}
        error={errors.name}
      />
      <Input
        label="telefone"
        placeholder="(xx) xxxxx-xxxx"
        type="tel"
        inputMode="numeric"
        value={formData.phone}
        onChange={(e) => onChange("phone", formatPhone(e.target.value))}
        error={errors.phone}
      />
      <Input
        label="e-mail"
        placeholder="seuemail@barber.com"
        type="email"
        value={formData.email}
        onChange={(e) => onChange("email", e.target.value)}
        error={errors.email}
      />
      <Input
        label="senha"
        placeholder="********"
        type={showPassword === true ? "text" : "password"}
        icon={showPassword === true ? <IconEyeOff /> : <IconEye />}
        value={formData.password}
        onClick={toggleShowPassword}
        onChange={(e) => onChange("password", e.target.value)}
        error={errors.password}
      />
      <Input
        label="Confirmar senha"
        placeholder="********"
        type={showConfirmPassword === true ? "text" : "password"}
        icon={showConfirmPassword === true ? <IconEyeOff /> : <IconEye />}
        value={formData.confirmPassword}
        onClick={toggleShowConfirmPassword}
        onChange={(e) => onChange("confirmPassword", e.target.value)}
        error={errors.confirmPassword}
      />
    </>
  );
}
