import z from "zod";

export const loginSchema = z.object({
  email: z.string().email("Email ou senha inválidos!"),
  password: z.string().min(8, "Email ou senha inválidos."),
});
export type LoginData = z.infer<typeof loginSchema>;

export const barberShopSchema = z.object({
  barberShopName: z.string().min(2, "O nome da barbearia é obrigatório."),
  road: z.string().min(2, "O endereço é obrigatório."),
  number: z
    .string()
    .min(1, "O número é obrigatório.")
    .regex(/^[1-9]/, "Número inválido."),
  district: z.string().min(2, "O bairro é obrigatório."),
  city: z.string().min(2, "A cidade é obrigatória."),
});
export type BarberShopData = z.infer<typeof barberShopSchema>;

export const contactSchema = z
  .object({
    name: z.string().min(2, "O nome é obrigatório."),
    phone: z
      .string()
      .refine(
        (value) =>
          value.replace(/\D/g, "").length === 11 ||
          value.replace(/\D/g, "").length < 10,
        "O telefone é obrigatório.",
      ),
    email: z.string().email("E-mail inválido!"),
    password: z
      .string()
      .min(8, "A senha deve ter no mínimo 8 caracteres.")
      .regex(/[A-Z]/, "A senha deve ter ao menos uma letra maiúscula.")
      .regex(/[0-9]/, "A senha deve ter ao menos um número.")
      .regex(
        /[@#$%&_-]/,
        "A senha deve ter ao menos um caractere especial. (@#$%&_-)",
      ),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As senhas não coincidem.",
    path: ["confirmPassword"],
  });
export type ContactData = z.infer<typeof contactSchema>;

/*export const hoursSchema = z.object({
  
});*/

//export type HoursData = z.infer<typeof hoursSchema>;

export function validateWithSchema<T>(schema: z.ZodSchema<T>, data: T) {
  const result = schema.safeParse(data);
  if (result.success) {
    return {};
  }

  const errors: Record<string, string[]> = {};
  result.error.issues.forEach((issue) => {
    const field = issue.path[0] as string;
    if (!errors[field]) {
      errors[field] = [];
    }
    errors[field].push(issue.message);
  });
  return errors;
}
