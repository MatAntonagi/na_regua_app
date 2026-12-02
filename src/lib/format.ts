import { TIMEZONE } from "../constants/time";
import { tz } from "@date-fns/tz";
import { addDays, format } from "date-fns";
import { ptBR } from "date-fns/locale";

const tzContext = tz(TIMEZONE);

export type CalendarDay = {
  key: string;
  weekday: string;
  day: string;
};

export function formatPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");

  digits.slice(0, 11);

  if (digits.length === 0) {
    return "";
  } else if (digits.length <= 2) {
    return `(${digits}`;
  } else if (digits.length <= 7) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}`;
  } else {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
  }
}

export function getInitials(name: string) {
  const parts = name.trim().split(/\s+/); //trim() remove os espaços das extremidades.Split(/\s+/) separa as palavras mesmo quando há espaços repetidos.

  if (parts[0] === "") {
    return "UN"; // caso não haja partes, retorna "UN" (Unknown)
  } else if (parts.length === 1) {
    return `${parts[0][0].toUpperCase()}`;
  } else {
    return `${parts[0][0].toUpperCase()}${parts[parts.length - 1][0].toUpperCase()}`; // pega a primeira letra do primeiro nome e a primeira letra do último nome
  }
}

export function formatLongDate(date: Date): string {
  const text = format(date, "EEEE, dd 'de' MMMM 'de' yyyy", {
    locale: ptBR,
    in: tzContext,
  });

  return text.charAt(0).toUpperCase() + text.slice(1); // Deixa a primeira letra maiuscula e junta com toda a frase
}

export function getNextDays(count: number): CalendarDay[] {
  const days: CalendarDay[] = [];
  const today = new Date();
  for (let i = 0; i < count; i++) {
    const date = addDays(today, i);
    days.push({
      key: format(date, "yyyy-MM-dd", { in: tzContext }),
      weekday: format(date, "EEE", { locale: ptBR, in: tzContext })
        .replace(".", "")
        .toUpperCase(),
      day: format(date, "dd", { in: tzContext }),
    });
  }
  return days;
}

export function formatCurrency(cents: number): string {
  const hasCents = cents % 100 !== 0;

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: hasCents ? 2 : 0,
  }).format(cents / 100);
}
