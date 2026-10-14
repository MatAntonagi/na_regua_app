"use client";
import { AuthLogo } from "@/src/app/(auth)/components/AuthLogo";
import { Input } from "@/src/components/ui/Input";
import { useState } from "react";
import { Button } from "@/src/components/ui/Button";
import { IconEye, IconEyeOff } from "@tabler/icons-react";
import Link from "next/link";
import { loginSchema, validateWithSchema } from "@/src/lib/validation";

export default function LoginPage() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  function updatedField(field: string, value: string) {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  function handleSubmit() {
    const validationErrors = validateWithSchema(loginSchema, formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);

    console.log("login válido, dados: ", formData);

    setIsLoading(false);
  }
  return (
    <div className="w-full h-full flex flex-col justify-start">
      <AuthLogo />
      <h1 className="text-h1 font-bold mb-1.5">Entrar</h1>
      <p className="text-secondary text-muted mb-7 font-light">
        Acesse sua agenda e seu financeiro
      </p>
      <form action="">
        <Input
          label="E-MAIL"
          placeholder="seuemail@barber.com"
          type="email"
          value={formData.email}
          onChange={(e) => updatedField("email", e.target.value)}
          error={errors.email}
        />
        <Input
          label="SENHA"
          placeholder="********"
          type={showPassword === true ? "text" : "password"}
          icon={showPassword === true ? <IconEyeOff /> : <IconEye />}
          onClick={() => setShowPassword((prev) => !prev)}
          value={formData.password}
          onChange={(e) => updatedField("password", e.target.value)}
          error={errors.password}
        />
      </form>
      <div className="w-full flex justify-end mb-6 text-accent text-secondary">
        <Link href="/forgot-password">Esqueceu sua senha?</Link>
      </div>
      <Button
        className="mb-4"
        size="md"
        onClick={handleSubmit}
        isLoading={isLoading}
      >
        Entrar
      </Button>
      <div className="w-full flex justify-center text-secondary text-muted">
        <p>
          Ainda não tem conta?{" "}
          <Link href="/register" className="text-ink font-bold">
            Cadastre-se
          </Link>
        </p>
      </div>
    </div>
  );
}
