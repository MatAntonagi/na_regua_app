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
