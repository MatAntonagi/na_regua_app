"use client";
import { AuthLogo } from "@/src/app/(auth)/components/AuthLogo";
import { Button } from "@/src/components/ui/Button";
import Link from "next/link";
import ProgressBar from "../components/register/ProgressBar";
import StepBarberShop from "../components/register/StepBarberShop";
import StepContact from "../components/register/StepContact";
import { StepHours } from "../components/register/StepHours";
import { useStep } from "@/src/hooks/useStepReturn";
import { IconChevronLeft } from "@tabler/icons-react";
import { useState } from "react";
import {
  barberShopSchema,
  contactSchema,
  validateWithSchema,
} from "@/src/lib/validation";
import { useSchedules } from "@/src/hooks/useSchedules";

export default function RegisterPage() {
  const { step, nextStep, prevStep } = useStep();
  const { schedules, updatedDay } = useSchedules();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    barberShopName: "",
    road: "",
    number: "",
    district: "",
    city: "",
    name: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState<Record<string, string[]>>({});

  function updatedField(field: string, value: string) {
    setFormData((prev) => {
      return { ...prev, [field]: value };
    });
  }

  function handleNextStep() {
    if (step === 1) {
      const validationErrors = validateWithSchema(barberShopSchema, {
        barberShopName: formData.barberShopName,
        road: formData.road,
        number: formData.number,
        district: formData.district,
        city: formData.city,
      });
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
      }
      setErrors({});
      nextStep();
    } else if (step === 2) {
      const validationErrors = validateWithSchema(contactSchema, {
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
      });
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
      }
      setErrors({});
      nextStep();
    } else {
      handleSubmit();
    }
  }

  function handleSubmit() {
    setIsLoading(true);
    console.log("cadastro finalizado:", formData, schedules);
    setIsLoading(false);
  }

  return (
    <div className="w-full h-full flex flex-col justify-start">
      <AuthLogo />
      <h1 className="text-h1 font-bold mb-1.5">Criar Conta</h1>
      <p className="text-secondary text-muted mb-7 font-light">
        Configure sua barbearia em poucos passos
      </p>
      <ProgressBar currentStep={step} />

      {step === 1 && (
        <StepBarberShop
          formData={formData}
          errors={errors}
          onChange={updatedField}
        />
      )}
      {step === 2 && (
        <StepContact
          formData={formData}
          errors={errors}
          onChange={updatedField}
          showPassword={showPassword}
          showConfirmPassword={showConfirmPassword}
          toggleShowPassword={() => setShowPassword((prev) => !prev)}
          toggleShowConfirmPassword={() =>
            setShowConfirmPassword((prev) => !prev)
          }
        />
      )}
      {step === 3 && <StepHours schedule={schedules} updatedDay={updatedDay} />}

      <div className="flex gap-4 mb-4">
        {step > 1 && (
          <Button
            isLoading={isLoading}
            className=" w-14 flex items-center justify-center p-0"
            variant="outline"
            onClick={prevStep}
          >
            <IconChevronLeft size={20} />
          </Button>
        )}
        <Button
          isLoading={isLoading}
          onClick={step === 3 ? handleSubmit : handleNextStep}
          className="flex-1"
        >
          {step === 3 ? "Criar Conta" : "Continuar"}
        </Button>
      </div>
      <div className="w-full flex justify-center text-secondary text-muted">
        <p>
          Já tem conta?{" "}
          <Link href="/login" className="text-ink font-bold">
            Entrar
          </Link>
        </p>
      </div>
    </div>
  );
}
