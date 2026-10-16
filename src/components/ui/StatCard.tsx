import { Card } from "./Card";

interface StatCardProps {
  label: string;
  value: string | number;
  variant?: "dark" | "light";
}

export function StatCard({ label, value, variant = "light" }: StatCardProps) {
  const textColor = variant === "dark" ? "text-paper" : "text-ink";
  const labelColor = variant === "dark" ? "text-paper/60" : "text-muted";

  return (
    <Card variant={variant}>
      <p className={`${labelColor} text-caption mb-2`}>{label}</p>
      <p className={`${textColor} text-h3 font-bold`}>{value}</p>
    </Card>
  );
}
