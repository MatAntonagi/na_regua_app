import { Card } from "./Card";
import { cn } from "@/src/lib/utils";
import { IconScissors, IconShoppingBag } from "@tabler/icons-react";
import { formatCurrency } from "@/src/lib/format";

interface TransactionRowProps {
  title: string;
  subtitle: string;
  amount: number;
  type: "income" | "expense";
}

export function TransactionRow({
  title,
  subtitle,
  amount,
  type,
}: TransactionRowProps) {
  const isIncome = type === "income";
  return (
    <Card variant="light" className="flex items-center gap-3 py-3.5">
      <div
        className={cn(
          "w-9 h-9 rounded-[10px] shrink-0 flex items-center justify-center",
          isIncome ? "bg-surface" : "bg-danger/10",
        )}
      >
        {isIncome ? (
          <IconScissors size={16} className="text-ink" />
        ) : (
          <IconShoppingBag size={16} className="text-danger" />
        )}
      </div>
      <div className="grid gap-0.5 flex-1">
        <p className="text-h5 font-bold">{title}</p>
        <p className="text-h6 text-muted">{subtitle}</p>
      </div>
      <p
        className={cn(
          " text-h5 font-bold",
          isIncome ? "text-ink" : "text-danger",
        )}
      >
        {isIncome ? "+" : "-"} {formatCurrency(amount)}
      </p>
    </Card>
  );
}
