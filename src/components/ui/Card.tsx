import { cn } from "@/src/lib/utils";

interface CardProps {
  variant?: "dark" | "light";
  className?: string;
  children: React.ReactNode;
}

export function Card({ children, variant = "light", className }: CardProps) {
  const variants = {
    dark: "bg-ink p-4 rounded-lg",
    light: "bg-paper p-4 rounded-lg border border-border",
  };
  return <div className={cn(variants[variant], className)}>{children}</div>;
}
